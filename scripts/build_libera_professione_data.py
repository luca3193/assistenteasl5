#!/usr/bin/env python3
"""Build a searchable dataset from the newest ASL5 intramoenia PDF linked on its official page."""
from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urljoin, urlparse, urlsplit, urlunsplit
from urllib.request import Request, urlopen

import pdfplumber

PAGE_URL = "https://www.asl5.liguria.it/PerilCittadino/LiberaProfessione.aspx"
USER_AGENT = "Assistente-ASL5/1.0 (+https://github.com/luca3193/assistenteasl5)"
DAYS = {
    "lunedi", "lunedì", "martedi", "martedì", "mercoledi", "mercoledì",
    "giovedi", "giovedì", "venerdi", "venerdì", "sabato", "domenica",
}
TABLE_SETTINGS = {
    "vertical_strategy": "lines",
    "horizontal_strategy": "lines",
    "snap_tolerance": 4,
    "join_tolerance": 4,
    "intersection_tolerance": 5,
    "edge_min_length": 8,
}


def clean(value: object) -> str:
    return re.sub(r"\s+", " ", str(value or "")).strip()


def normalize(value: object) -> str:
    text = clean(value).lower()
    text = text.replace("à", "a").replace("á", "a").replace("è", "e")
    text = text.replace("é", "e").replace("ì", "i").replace("ò", "o").replace("ù", "u")
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9\s]", " ", text)).strip()


class ASL5DocumentPageParser(HTMLParser):
    """Collect table rows, cell text and links without external HTML dependencies."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.rows: list[dict] = []
        self.row: dict | None = None
        self.cell: dict | None = None
        self.anchor: dict | None = None

    def _close_cell(self) -> None:
        if self.row is not None and self.cell is not None:
            self.cell["text"] = clean(" ".join(self.cell["text_parts"]))
            self.row["cells"].append(self.cell)
        self.cell = None

    def _close_row(self) -> None:
        if self.row is not None:
            self._close_cell()
            self.rows.append(self.row)
        self.row = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        tag = tag.lower()
        if tag == "tr":
            self._close_row()
            self.row = {"cells": []}
        elif tag in ("td", "th") and self.row is not None:
            self._close_cell()
            self.cell = {"text_parts": [], "links": []}
        elif tag == "a" and self.cell is not None:
            attributes = dict(attrs)
            href = attributes.get("href") or ""
            self.anchor = {"href": href, "text_parts": []}

    def handle_data(self, data: str) -> None:
        if self.cell is not None:
            self.cell["text_parts"].append(data)
        if self.anchor is not None:
            self.anchor["text_parts"].append(data)

    def handle_endtag(self, tag: str) -> None:
        tag = tag.lower()
        if tag == "a" and self.anchor is not None:
            self.anchor["text"] = clean(" ".join(self.anchor["text_parts"]))
            if self.cell is not None:
                self.cell["links"].append(self.anchor)
            self.anchor = None
        elif tag in ("td", "th"):
            self._close_cell()
        elif tag == "tr":
            self._close_row()

    def close(self) -> None:
        super().close()
        self._close_row()


def fetch_bytes(url: str, accept: str, timeout: int = 60) -> tuple[bytes, str]:
    request = Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": accept,
            "Cache-Control": "no-cache",
        },
    )
    with urlopen(request, timeout=timeout) as response:
        payload = response.read()
        final_url = response.geturl()
    return payload, final_url


def parse_document_date(value: str) -> datetime:
    return datetime.strptime(value, "%d/%m/%Y")


def discover_latest_pdf() -> tuple[str, str]:
    payload, final_url = fetch_bytes(PAGE_URL, "text/html,application/xhtml+xml")
    if urlparse(final_url).hostname not in {"www.asl5.liguria.it", "asl5.liguria.it"}:
        raise RuntimeError(f"La pagina di Libera Professione ha reindirizzato a un host inatteso: {final_url}")
    html = payload.decode("utf-8", errors="replace")
    parser = ASL5DocumentPageParser()
    parser.feed(html)
    parser.close()

    candidates: list[tuple[datetime, str, str]] = []
    for row in parser.rows:
        cells = row["cells"]
        row_text = " ".join(cell["text"] for cell in cells)
        normalized_row = normalize(row_text)
        is_professional_list = (
            "elenco dei professionisti" in normalized_row
            and (
                "libera professione" in normalized_row
                or "libero professionale intramuraria" in normalized_row
                or "intramoenia" in normalized_row
            )
        )
        if not is_professional_list:
            continue

        dates = re.findall(r"\b\d{2}/\d{2}/\d{4}\b", row_text)
        if not dates:
            raise RuntimeError("Trovata la riga del tariffario ASL5, ma manca la data di modifica.")

        links = [link for cell in cells for link in cell["links"]]
        download_links = [
            link for link in links
            if link.get("href")
            and "linkclick.aspx" in link["href"].lower()
        ]
        if not download_links:
            raise RuntimeError("Trovata la riga del tariffario ASL5, ma manca il collegamento Download.")

        # Prefer the explicit Download anchor (rather than a title/details link).
        download_links.sort(
            key=lambda link: (
                "download" in normalize(link.get("text", "")),
                "forcedownload=true" in link.get("href", "").lower(),
            ),
            reverse=True,
        )
        href = urljoin(final_url, download_links[0]["href"])
        # Canonicalize query ordering so harmless HTML parameter reordering
        # does not look like a changed PDF on every daily check.
        parts = urlsplit(href)
        canonical_query = urlencode(sorted(parse_qsl(parts.query, keep_blank_values=True)))
        href = urlunsplit((parts.scheme, parts.netloc, parts.path, canonical_query, parts.fragment))
        parsed_url = urlparse(href)
        if parsed_url.scheme != "https" or parsed_url.hostname not in {
            "www.asl5.liguria.it", "asl5.liguria.it"
        }:
            raise RuntimeError(f"Il PDF del tariffario punta a un host non autorizzato: {href}")

        document_date = parse_document_date(dates[0])
        candidates.append((document_date, href, row_text))

    if not candidates:
        raise RuntimeError(
            "Nella pagina ufficiale ASL5 non è stata individuata la riga "
            "'Elenco dei professionisti esercitanti l'attività di Libera Professione Intramuraria'. "
            "Il deploy viene interrotto per non riutilizzare un PDF vecchio."
        )

    candidates.sort(key=lambda item: item[0], reverse=True)
    date_value, pdf_url, _ = candidates[0]
    return date_value.strftime("%Y-%m-%d"), pdf_url


def parse_money(value: str) -> int | float | None:
    match = re.search(r"\d+(?:[.,]\d{1,2})?", value.replace(" ", ""))
    if not match:
        return None
    number = float(match.group(0).replace(",", "."))
    return int(number) if number.is_integer() else number


def parse_time(value: str) -> str:
    match = re.search(r"\b\d{1,2}[.:]\d{2}\b", value)
    return match.group(0).replace(":", ".") if match else ""


def parse_row(cells: list[object], page_number: int) -> dict | None:
    if len(cells) < 8:
        return None
    values = [clean(cell) for cell in cells[:8]]
    if not any(values):
        return None

    header = " ".join(values).upper()
    if "MEDICO" in header and ("QUALIFICA" in header or "TARIFFA" in header):
        return None

    doctor, qualification, service, raw_price, location, raw_day, raw_start, raw_end = values
    price = parse_money(raw_price)
    day = raw_day.lower().strip()
    start = parse_time(raw_start)
    end = parse_time(raw_end)

    if not doctor or not qualification or not service or price is None or not location:
        return None
    if day not in DAYS or not start or not end:
        return None
    if len(doctor) > 100 or len(service) > 180 or len(location) > 120:
        return None

    return {
        "doctor": doctor,
        "qualification": qualification,
        "service": service,
        "price": price,
        "location": location,
        "day": day,
        "start": start,
        "end": end,
        "page": page_number,
    }


def download_pdf(pdf_url: str, destination: Path) -> None:
    payload, final_url = fetch_bytes(pdf_url, "application/pdf,*/*", timeout=90)
    if urlparse(final_url).hostname not in {"www.asl5.liguria.it", "asl5.liguria.it"}:
        raise RuntimeError(f"Il download del PDF ha reindirizzato a un host inatteso: {final_url}")
    if not payload.startswith(b"%PDF-"):
        raise RuntimeError("Il collegamento Download della pagina ASL5 non ha restituito un PDF valido.")
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_bytes(payload)


def extract_records(pdf_path: Path) -> list[dict]:
    records: list[dict] = []
    seen: set[tuple] = set()
    with pdfplumber.open(str(pdf_path)) as pdf:
        if len(pdf.pages) < 5:
            raise RuntimeError(f"PDF inatteso: soltanto {len(pdf.pages)} pagine.")
        for page_number, page in enumerate(pdf.pages, start=1):
            tables = page.extract_tables(table_settings=TABLE_SETTINGS) or []
            for table in tables:
                for cells in table:
                    if not cells:
                        continue
                    record = parse_row(cells, page_number)
                    if record is None:
                        continue
                    key = tuple(record[field] for field in (
                        "doctor", "qualification", "service", "price",
                        "location", "day", "start", "end"
                    ))
                    if key in seen:
                        continue
                    seen.add(key)
                    records.append(record)

    if len(records) < 100:
        raise RuntimeError(
            "Estrazione tabellare incompleta: "
            f"soltanto {len(records)} righe valide. Deploy interrotto per sicurezza."
        )
    return records


def write_github_output(path: str | None, key: str, value: str) -> None:
    if not path:
        return
    with open(path, "a", encoding="utf-8") as output:
        output.write(f"{key}={value}\n")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", default="libera-professione-data.js")
    parser.add_argument("--pdf", default="/tmp/asl5-libera-professione.pdf")
    parser.add_argument("--version-file", default=".github/libera-professione-version.json")
    parser.add_argument("--only-if-newer", action="store_true")
    parser.add_argument("--github-output", default=None)
    args = parser.parse_args()

    pdf_path = Path(args.pdf)
    output_path = Path(args.output)
    version_path = Path(args.version_file)
    try:
        document_date, pdf_url = discover_latest_pdf()
        print(f"Documento trovato sulla pagina ASL5: {document_date} · {pdf_url}")

        previous = {}
        if version_path.exists():
            previous = json.loads(version_path.read_text(encoding="utf-8"))
        previous_date = str(previous.get("documentDate") or "")
        previous_url = str(previous.get("pdfUrl") or "")
        is_new = document_date > previous_date or (
            document_date == previous_date and pdf_url != previous_url
        )

        if args.only_if_newer and not is_new:
            print(
                f"Nessun aggiornamento: versione già acquisita ({previous_date or 'non registrata'}). "
                "Il Worker non verrà ridistribuito."
            )
            write_github_output(args.github_output, "updated", "false")
            write_github_output(args.github_output, "document_date", document_date)
            return 0

        download_pdf(pdf_url, pdf_path)
        records = extract_records(pdf_path)

        orl_rows = [
            row for row in records
            if "OTOIATRA" in row["qualification"].upper()
            or "OTORINOLARINGOIATR" in row["service"].upper()
            or "VISITA ORL" in row["service"].upper()
        ]
        orl_professionals = sorted({row["doctor"] for row in orl_rows})
        print(
            "Verifica ORL: "
            f"{len(orl_rows)} righe · {len(orl_professionals)} professionisti: "
            + (", ".join(orl_professionals) if orl_professionals else "nessuna voce ORL nel nuovo documento")
        )

        dataset = {
            "documentDate": document_date,
            "sourceUrl": pdf_url,
            "pageUrl": PAGE_URL,
            "rowCount": len(records),
            "rows": records,
        }
        output_path.write_text(
            "export default " + json.dumps(dataset, ensure_ascii=False, separators=(",", ":")) + ";\n",
            encoding="utf-8",
        )

        version_path.parent.mkdir(parents=True, exist_ok=True)
        version_path.write_text(
            json.dumps(
                {"documentDate": document_date, "pdfUrl": pdf_url, "rowCount": len(records)},
                ensure_ascii=False,
                indent=2,
            ) + "\n",
            encoding="utf-8",
        )

        print(f"Tariffario ASL5 estratto: {len(records)} righe uniche · {document_date}")
        print(f"Modulo generato: {output_path} ({output_path.stat().st_size} byte)")
        write_github_output(args.github_output, "updated", "true" if is_new else "false")
        write_github_output(args.github_output, "document_date", document_date)
        write_github_output(args.github_output, "row_count", str(len(records)))
        return 0
    except Exception as error:
        print(f"ERRORE tariffario Libera Professione: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())

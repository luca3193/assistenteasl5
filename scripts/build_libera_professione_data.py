#!/usr/bin/env python3
"""Build a searchable JavaScript dataset from the official ASL5 intramoenia PDF."""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from urllib.request import Request, urlopen

import pdfplumber

PDF_URL = (
    "https://www.asl5.liguria.it/Portals/0/PerIlCittadino/LiberaProfessione/"
    "20261116_LP_webAgendeAperte_al2026-11-16.pdf?ver=2026-11-16-170502-157"
)
DATASET_DATE = "2026-11-16"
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

    # Keep only complete agenda rows; a partial/merged table row is safer to omit.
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

def download_pdf(destination: Path) -> None:
    request = Request(PDF_URL, headers={"User-Agent": "Assistente-ASL5/1.0"})
    with urlopen(request, timeout=60) as response:
        payload = response.read()
    if not payload.startswith(b"%PDF-"):
        raise RuntimeError("Il collegamento ASL5 non ha restituito un PDF valido.")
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

def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", default="libera-professione-data.js")
    parser.add_argument("--pdf", default="/tmp/asl5-libera-professione.pdf")
    args = parser.parse_args()

    pdf_path = Path(args.pdf)
    output_path = Path(args.output)
    try:
        download_pdf(pdf_path)
        records = extract_records(pdf_path)
        orl_rows = [
            row for row in records
            if "OTOIATRA" in row["qualification"].upper()
            or "OTORINOLARINGOIATR" in row["service"].upper()
            or "VISITA ORL" in row["service"].upper()
        ]
        orl_professionals = sorted({row["doctor"] for row in orl_rows})
        if len(orl_professionals) < 2:
            raise RuntimeError(
                "Verifica ORL non superata: il tariffario estratto non contiene "
                "almeno due professionisti otorinolaringoiatri riconoscibili."
            )
        print(
            "Verifica ORL: "
            f"{len(orl_rows)} righe · {len(orl_professionals)} professionisti: "
            + ", ".join(orl_professionals)
        )
        dataset = {
            "documentDate": DATASET_DATE,
            "sourceUrl": PDF_URL,
            "rowCount": len(records),
            "rows": records,
        }
        output_path.write_text(
            "export default " + json.dumps(dataset, ensure_ascii=False, separators=(",", ":")) + ";\n",
            encoding="utf-8",
        )
        print(f"Tariffario ASL5 estratto: {len(records)} righe uniche · {DATASET_DATE}")
        print(f"Modulo generato: {output_path} ({output_path.stat().st_size} byte)")
        return 0
    except Exception as error:
        print(f"ERRORE tariffario Libera Professione: {error}", file=sys.stderr)
        return 1

if __name__ == "__main__":
    raise SystemExit(main())

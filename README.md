# Assistente ASL5 2.1

Applicazione web indipendente e installabile (PWA), realizzata con HTML, CSS e JavaScript vanilla. Non richiede Android Studio né Android SDK.

## Applicazione web

- Interfaccia responsive desktop e smartphone.
- Guida locale con categorie, risposte e collegamenti alle pagine istituzionali ASL5.
- Chat conversazionale collegata a Cloudflare Workers AI (Gemma 4 26B A4B), con cronologia limitata alla sessione e contesto tratto dalla guida locale.
- Dettatura vocale, copia e condivisione delle risposte (quando supportate dal browser).
- Installazione come PWA e cache offline dell'interfaccia.
- Le domande non vengono salvate in un account o in un archivio personale.

## Pubblicazione su GitHub Pages

Il sito viene pubblicato dal branch `main`, cartella `/ (root)`, tramite **Settings → Pages**.

URL previsto: `https://luca3193.github.io/assistenteasl5/`.

## Backend AI Cloudflare (predisposto)

Il repository contiene già:

- `cloudflare-worker.js`: endpoint backend per le richieste alla chat.
- `wrangler.toml`: nome Worker e binding Workers AI `AI`.
- `.github/workflows/deploy-worker.yml`: deploy automatico con GitHub Actions.

Per abilitare il deploy automatico una sola volta:

1. Nel dashboard Cloudflare apri **Manage Account → Account API tokens** e crea un token usando il modello **Edit Cloudflare Workers**. Limita il token al solo account Cloudflare su cui pubblicherai il Worker.
2. In GitHub apri **Settings → Secrets and variables → Actions → New repository secret**.
3. Crea il secret `CLOUDFLARE_API_TOKEN` con il token appena creato.
4. Crea il secret `CLOUDFLARE_ACCOUNT_ID` con l'Account ID Cloudflare.
5. Vai su **Actions** e avvia **Deploy Assistente ASL5 AI Worker** con **Run workflow**, oppure modifica `cloudflare-worker.js` e fai push su `main`.

GitHub Actions distribuirà il Worker chiamato `assistente-asl5-ai`. Il binding Workers AI e il limite orientativo di 25 richieste ogni 60 secondi per IP vengono configurati dal file `wrangler.toml`, quindi non occorre inserirli manualmente nel dashboard. Il limite è approssimativo e può coinvolgere persone diverse che condividono la stessa rete. La prima pubblicazione richiede che Workers AI sia disponibile nell'account Cloudflare e che il dominio `workers.dev` sia attivo.

Documentazione ufficiale:
- [Deploy Workers con GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/)
- [Binding Workers AI con Wrangler](https://developers.cloudflare.com/workers-ai/get-started/workers-wrangler/)

**Stato attuale:** il Worker è pubblicato e il client GitHub Pages è collegato a `https://assistente-asl5-ai.lucameo3193.workers.dev/chat`. Il deploy del Worker e quello di GitHub Pages risultano completati con successo. È ancora necessario effettuare una prova pratica dal browser per verificare la generazione della risposta end-to-end.

## Aggiornamento delle informazioni ASL5

La guida locale si trova nell'array `KNOWLEDGE_BASE` di `script.js`. Prima di modificare numeri, recapiti, orari o procedure, verificare sempre il contenuto della pagina istituzionale collegata. Non aggiungere contenuti sanitari personalizzati o dati identificativi.

Le risposte generate dall'AI dovranno essere basate sulle fonti ASL5 fornite al backend. Se le fonti non contengono la risposta, l'assistente deve dichiarare il limite e indirizzare al portale ufficiale, senza inventare procedure o contatti.

## Privacy e limiti

Il progetto è indipendente e non è affiliato, approvato né gestito da ASL 5 Spezzino. Non sostituisce i canali ufficiali, le indicazioni del personale sanitario o i servizi di emergenza.

Non inserire nella chat dati sanitari, codici fiscali, recapiti personali, password o referti. Il testo della domanda, una parte della cronologia recente e le informazioni pubbliche della guida vengono inviati a Cloudflare per elaborare la risposta. Non inviare dati personali o sanitari. Per le emergenze chiamare il 112.


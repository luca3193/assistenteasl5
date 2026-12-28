# Assistente ASL5 2.2

Applicazione web indipendente e installabile (PWA), realizzata con HTML, CSS e JavaScript vanilla. Non richiede Android Studio né Android SDK.

## Applicazione web

- Interfaccia responsive desktop e smartphone.
- Guida locale con categorie, risposte e collegamenti alle pagine istituzionali ASL5.
- Chat conversazionale collegata a Cloudflare Workers AI (Gemma 4 26B A4B), con cronologia limitata alla sessione e contesto tratto dalla guida locale.
- Ricerca web in tempo reale tramite Cloudflare Web Search API (provider Ceramic), con fonti classificate e link consultati mostrati nella risposta.
- Priorità alle fonti istituzionali per procedure e indicazioni operative; testate giornalistiche come fonti secondarie per notizie e contesto.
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

GitHub Actions distribuirà il Worker chiamato `assistente-asl5-ai`. Il binding Workers AI, il limite orientativo di 25 richieste ogni 60 secondi per IP e la ricerca web tramite `env.AI.websearch()` vengono configurati nel Worker. La ricerca usa il gateway Cloudflare `default` e il provider Ceramic, senza una nuova API key. Per usarla occorre che l'account abbia crediti AI Gateway sufficienti e il gateway sia utilizzabile. Il limite IP è approssimativo e può coinvolgere persone diverse che condividono la stessa rete. La prima pubblicazione richiede che Workers AI sia disponibile nell'account Cloudflare e che il dominio `workers.dev` sia attivo.

Documentazione ufficiale:
- [Deploy Workers con GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/)
- [Binding Workers AI con Wrangler](https://developers.cloudflare.com/workers-ai/get-started/workers-wrangler/)

**Stato attuale:** il client GitHub Pages è collegato a `https://assistente-asl5-ai.lucameo3193.workers.dev/chat`. Il Worker effettua una ricerca web live per ogni domanda e restituisce fino a 7 fonti; il frontend mostra i link e il tipo di fonte. È necessario mantenere un saldo di crediti AI Gateway per il provider Ceramic. Se la ricerca web non è disponibile o non ha crediti, il Worker continua con le fonti locali e il client segnala la modalità guida locale.

## Aggiornamento delle informazioni ASL5

La guida locale si trova nell'array `KNOWLEDGE_BASE` di `script.js`. Prima di modificare numeri, recapiti, orari o procedure, verificare sempre il contenuto della pagina istituzionale collegata. Non aggiungere contenuti sanitari personalizzati o dati identificativi.

Le risposte generate dall'AI dovranno essere basate sulle fonti ASL5 fornite al backend. Se le fonti non contengono la risposta, l'assistente deve dichiarare il limite e indirizzare al portale ufficiale, senza inventare procedure o contatti.

## Privacy e limiti

Il progetto è indipendente e non è affiliato, approvato né gestito da ASL 5 Spezzino. Non sostituisce i canali ufficiali, le indicazioni del personale sanitario o i servizi di emergenza.

Non inserire nella chat dati sanitari, codici fiscali, recapiti personali, password o referti. Il testo della domanda, una parte della cronologia recente e le informazioni pubbliche della guida vengono inviati a Cloudflare. La domanda viene inoltre passata a Cloudflare Web Search/Ceramic per cercare pagine pubbliche; i titoli, gli URL e gli estratti dei risultati vengono forniti al modello per generare una risposta con riferimenti. Non inviare dati personali o sanitari. Per le emergenze chiamare il 112.


## Ricerca web e costi indicativi

La ricerca è effettuata attraverso il binding `env.AI.websearch()` e il gateway Cloudflare `default`, con provider Ceramic. La documentazione Cloudflare riporta un prezzo Ceramic di **$0,25 per 1.000 ricerche** e Zero Data Retention per il provider. Cloudflare richiede crediti AI Gateway caricati nell'account; gli acquisti tramite Unified Billing hanno una commissione del 5%. I prezzi e le condizioni possono cambiare: controllare il dashboard Cloudflare e la documentazione ufficiale prima dell'uso continuativo.

Fonti tecniche: [Cloudflare Web Search API](https://developers.cloudflare.com/web-search/), [Provider e prezzi](https://developers.cloudflare.com/web-search/providers/), [AI Gateway Unified Billing](https://developers.cloudflare.com/ai-gateway/features/unified-billing/).

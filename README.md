# Assistente ASL5 2.12.0

Applicazione web indipendente e installabile (PWA), realizzata con HTML, CSS e JavaScript vanilla. Non richiede Android Studio né Android SDK.

## Applicazione web

- Interfaccia responsive desktop e smartphone.
- Guida locale con categorie, risposte e collegamenti alle pagine istituzionali ASL5.
- Chat conversazionale collegata a Cloudflare Workers AI (Gemma 4 26B A4B), con continuità del contesto nella sessione, riconoscimento delle risposte brevi e fonti locali selezionate usando anche i passaggi precedenti.
- Consultazione di feed RSS pubblici (Google News e Il Secolo XIX – La Spezia) senza API key e senza crediti AI Gateway; i link alle notizie utilizzate vengono mostrati nella risposta.
- Priorità alle fonti istituzionali per procedure e indicazioni operative; testate giornalistiche come fonti secondarie per notizie e contesto.
- Contesto organizzativo ricavato dal Piano Organizzativo Aziendale ASL5 (aggiornamento febbraio 2025), passato al modello solo per domande sull'organigramma e sulle afferenze; non crea una schermata o un elenco consultabile.\n- Dettatura vocale, copia e condivisione delle risposte (quando supportate dal browser).
- Installazione come PWA e cache offline dell'interfaccia.
- Pulsante nell’app installata per controllare gli aggiornamenti del service worker e applicarli senza disinstallare/reinstallare la PWA.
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

GitHub Actions distribuirà il Worker chiamato `assistente-asl5-ai`. Il binding Workers AI, il limite orientativo di 25 richieste ogni 60 secondi per IP e la lettura dei feed RSS pubblici vengono gestiti dal Worker. La consultazione dei feed non richiede una nuova API key né crediti AI Gateway: usa richieste HTTP standard dal Worker. Il limite IP è approssimativo e può coinvolgere persone diverse che condividono la stessa rete. La prima pubblicazione richiede che Workers AI sia disponibile nell'account Cloudflare e che il dominio `workers.dev` sia attivo.

Documentazione ufficiale:
- [Deploy Workers con GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/)
- [Binding Workers AI con Wrangler](https://developers.cloudflare.com/workers-ai/get-started/workers-wrangler/)

**Stato attuale:** il client GitHub Pages è collegato a `https://assistente-asl5-ai.lucameo3193.workers.dev/chat`. Il Worker consulta i feed RSS pubblici di Google News e Il Secolo XIX – La Spezia, seleziona fino a 7 notizie recenti e restituisce titoli, testata, data ed eventuali estratti; il frontend mostra i collegamenti. La ricerca non usa Cloudflare Web Search API, Ceramic o crediti AI Gateway. Se uno o entrambi i feed non rispondono, la chat continua con la guida locale ASL5 e le informazioni istituzionali.

## Aggiornamento delle informazioni ASL5

La guida locale si trova nell'array `KNOWLEDGE_BASE` di `script.js`. Prima di modificare numeri, recapiti, orari o procedure, verificare sempre il contenuto della pagina istituzionale collegata. Non aggiungere contenuti sanitari personalizzati o dati identificativi.

Le risposte generate dall'AI dovranno essere basate sulle fonti ASL5 fornite al backend. Se le fonti non contengono la risposta, l'assistente deve dichiarare il limite e indirizzare al portale ufficiale, senza inventare procedure o contatti.

### Contesto organizzativo e rubrica interna\n\nIl Worker include un riepilogo delle strutture e delle afferenze tratto dal Piano Organizzativo Aziendale ASL 5 Spezzino, deliberazioni n. 592 del 20/06/2024 e n. 1137 del 24/12/2024, aggiornamento febbraio 2025. Questo contesto viene aggiunto alla richiesta del modello soltanto quando la domanda riguarda organigramma, dipartimenti, strutture o dipendenze organizzative. L'assistente deve indicare che si tratta di una fotografia storica e non usarla per affermare i titolari attuali degli incarichi.\n\nLa rubrica telefonica interna caricata per l'analisi non è stata inserita nel backend pubblico: contiene nominativi e recapiti che richiedono una verifica di autorizzazione e un canale con autenticazione prima di poter essere usati in un'app pubblica. Il contesto organizzativo integrato non contiene nominativi del personale né numeri interni o cellulari.\n\n## Accesso interno senza schermata di login

La chat tenta automaticamente `/staff/chat`, protetto da Cloudflare Access, prima di usare la chat pubblica. Configurando una policy Access **Allow** con selettore **IP ranges** per la rete aziendale, chi si collega da quella rete non deve inserire email o password. Fuori dalla rete autorizzata, l'app ricade su `/chat` e la rubrica non viene consultata.

Proteggere il percorso `assistente-asl5-ai.lucameo3193.workers.dev/staff/*` (non l'intero Worker), usando una policy Allow con gli IP/CIDR pubblici forniti dall'IT ASL5. Impostare nel Worker `ASL5_ACCESS_AUD` con l'Audience Tag dell'app Access; `ASL5_ACCESS_TEAM_DOMAIN` è necessario solo per il fallback di verifica JWT. Se `ASL5_DIRECTORY_ADMIN_EMAILS` è vuota, ogni IP autorizzato dalla policy può importare/aggiornare la rubrica: valorizzarla per restringere l'importazione a indirizzi nominativi quando si usa una policy identity-based.

Bucket R2: `assistente-asl5-directory`, binding `ASL5_DIRECTORY`. Non abilitare R2 public access o un custom domain. L'importazione avviene sulla pagina Worker `/staff/directory/upload`, raggiungibile solo dopo la policy IP Access; caricare il JSON strutturato e, facoltativamente, il PDF originale.

## Area interna e rubrica riservata

Il backend separa la chat pubblica dall'area personale:

- `POST /chat` resta pubblico e **non legge mai** l'archivio della rubrica.
- `GET /staff/session` deve essere protetto da una Cloudflare Access Application. Dopo aver verificato il JWT Cloudflare Access, il Worker rilascia un token personale firmato, valido 8 ore e conservato in `sessionStorage` nel browser.
- `POST /staff/chat` accetta solo il token firmato e passa al modello esclusivamente le voci della rubrica pertinenti alla domanda.
- `GET /staff/directory/status` mostra soltanto lo stato e il numero di voci caricate.
- `POST /staff/directory/import` consente l'importazione soltanto agli indirizzi elencati in `ASL5_DIRECTORY_ADMIN_EMAILS`.

### Configurazione Cloudflare necessaria

Questa parte è predisposta nel Worker ma rimane inattiva finché non vengono aggiunti i binding e le impostazioni del tuo account:

1. In **Cloudflare Zero Trust → Access → Applications**, crea una Self-hosted application che protegga **solo** il percorso `assistente-asl5-ai.lucameo3193.workers.dev/staff/session`. Configura una policy Allow per gli account/indirizzi aziendali autorizzati. Non proteggere l'intero Worker: la chat pubblica `/chat` deve restare accessibile.
2. In **Workers & Pages → assistente-asl5-ai → Settings → Variables and Secrets**, configura:
   - `ASL5_ACCESS_TEAM_DOMAIN`: dominio del team Zero Trust (es. `nome-team.cloudflareaccess.com`);
   - `ASL5_ACCESS_AUD`: Audience Tag della Access Application;
   - `ASL5_DIRECTORY_SIGNING_KEY`: secret casuale di almeno 32 caratteri;
   - `ASL5_STAFF_EMAILS`: elenco facoltativo di email autorizzate all'accesso, separate da virgola;
   - `ASL5_DIRECTORY_ADMIN_EMAILS`: email autorizzate a importare/sostituire la rubrica, separate da virgola.
3. Crea un namespace **Workers KV** in Cloudflare. Copia il relativo ID e aggiungi al `wrangler.toml` questo blocco, sostituendo il segnaposto con l'ID reale:

   ```toml
   [[kv_namespaces]]
   binding = "ASL5_DIRECTORY"
   id = "<KV_NAMESPACE_ID>"
   ```

   Poi esegui il deploy del Worker. Il file `wrangler.toml` è la configurazione di riferimento per i binding; non basta crearli solo dal dashboard perché il successivo deploy con Wrangler può sovrascrivere la configurazione. Non caricare il JSON nel repository GitHub.
4. Dopo aver collegato il KV, l'endpoint di importazione accetta un JSON con un array `records`. Ogni voce può contenere: `unit`, `function`, `surname`, `firstName`, `name`, `number`, `shortSP`, `shortSZ`, `category`, `site`, `address`. Il Worker normalizza i campi e memorizza il contenuto in KV, non nel codice sorgente.

Esempio del formato di importazione:

```json
{
  "source": "Rubrica interna ASL5",
  "records": [
    {
      "unit": "UROLOGIA",
      "function": "SEGRETERIA",
      "number": "2506",
      "site": "SARZANA",
      "address": "Ospedale San Bartolomeo"
    }
  ]
}
```

Per importare, usare un token di sessione personale con un indirizzo presente in `ASL5_DIRECTORY_ADMIN_EMAILS`:

```bash
curl -X POST "https://assistente-asl5-ai.lucameo3193.workers.dev/staff/directory/import" \
  -H "Authorization: Bearer $ASL5_STAFF_TOKEN" \
  -H "Content-Type: application/json" \
  --data-binary @rubrica.json
```

La rubrica PDF non è ancora stata caricata nel KV. La ricerca dell'AI restituisce al massimo 8 voci pertinenti e soltanto nel percorso `/staff/chat`; non esiste un endpoint pubblico che elenchi o esporti i contatti. L'accesso personale scade dopo 8 ore. Per revocare tutte le sessioni già emesse è sufficiente ruotare `ASL5_DIRECTORY_SIGNING_KEY`.

## Privacy e limiti

Il progetto è indipendente e non è affiliato, approvato né gestito da ASL 5 Spezzino. Non sostituisce i canali ufficiali, le indicazioni del personale sanitario o i servizi di emergenza.

Non inserire nella chat dati sanitari, codici fiscali, recapiti personali, password o referti. Il testo della domanda, una parte della cronologia recente e le informazioni pubbliche della guida vengono inviati a Cloudflare. Il Worker recupera feed RSS pubblici a query fissa (senza inoltrare il testo della domanda a un motore di ricerca esterno); titoli, testata, date, URL ed estratti pubblici vengono forniti al modello per generare una risposta con riferimenti. Non inviare dati personali o sanitari. Per le emergenze chiamare il 112.


## Modalità gratuita e fonti esterne

La ricerca esterna usa due feed RSS pubblici:

- Google News RSS: risultati relativi ad ASL 5, ASL5, ospedali e sanità nella zona della Spezia e in Liguria.
- Il Secolo XIX – La Spezia: feed locale indicato nella pagina RSS ufficiale del quotidiano.

Il Worker legge questi feed con normali richieste HTTP, senza API key, Cloudflare Web Search API, provider Ceramic o crediti AI Gateway. Per le richieste su titolari di incarichi, il Worker può costruire una query Google News RSS usando esclusivamente il nome riconosciuto del reparto e parole generiche come primario, direttore, nomina e trasferimento; non inoltra il testo completo della domanda. Le altre richieste continuano a usare i feed RSS preimpostati. I risultati RSS sono titoli e brevi estratti, non una ricerca completa di tutto il web; i link aprono la pagina originale o il risultato del publisher. La disponibilità e la struttura dei feed dipendono dai rispettivi editori e possono cambiare.

Workers AI mantiene la quota gratuita prevista da Cloudflare: **10.000 Neurons al giorno**. Il piano Workers Free include **100.000 richieste al giorno**. Se una quota gratuita viene esaurita, il servizio può smettere temporaneamente di rispondere fino al ripristino della quota; per mantenere la modalità gratuita non attivare piani o ricariche a pagamento. Le quote sono soggette alle condizioni Cloudflare.

Fonti tecniche:
- [Workers Free – limiti e richieste](https://developers.cloudflare.com/workers/platform/limits/)
- [Workers AI – prezzi e quota gratuita](https://developers.cloudflare.com/workers-ai/platform/pricing/)
- [Feed RSS Il Secolo XIX](https://www.ilsecoloxix.it/utility/feed-rss-lwdzzrnj/)
- [RSS di ANSA](https://www.ansa.it/sito/static/ansa_rss.html) (consultato per le condizioni d'uso; non integrato nell'app)


## Esempio di orientamento per esame specialistico

La scheda locale **Cistoscopia: Urologia a Sarzana** associa l'esame all'attività ambulatoriale di Urologia dell'Ospedale San Bartolomeo di Sarzana (Padiglione 0), con prenotazione CUP per le cistoscopie programmate. Riferimenti ufficiali: [Urologia](https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto.aspx?rid=67) e [Ambulatori di Urologia](https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto/Profili.aspx?lid=3&rid=67).


## Catalogo orientativo esami e sedi (versione 2.6)

La guida locale include collegamenti verificati tra alcune prestazioni e le strutture ASL5:
- Cistoscopia: Urologia, Ospedale San Bartolomeo di Sarzana.
- ECG, ecocardiogramma, Holter ed ECG da sforzo: Cardiologia, Ospedale Sant'Andrea di La Spezia.
- Gastroscopia e colonscopia: Gastroenterologia, Ospedale Sant'Andrea di La Spezia.
- Spirometria e prove di funzionalità respiratoria: Pneumologia, Ospedale San Bartolomeo di Sarzana.
- EEG ed EMG: Neurologia, Ospedale Sant'Andrea di La Spezia.
- OCT, pachimetria e fluorangiografia: Oftalmologia, Ospedale San Bartolomeo di Sarzana.
- Radiografie, ecografie, TC e RM: sedi multiple (Sant'Andrea, San Bartolomeo, San Nicolò); l'esame preciso determina la sede.

Le schede riportano le modalità di prenotazione solo quando indicate nella pagina ASL5. Per i casi non documentati l'assistente deve dichiarare il limite o chiedere un dettaglio, senza inventare percorsi. Le corrispondenze non sono un catalogo completo di tutte le prestazioni aziendali.


## Orari di visita ai degenti e recapiti dei reparti

Quando una domanda riguarda gli orari di visita, il Worker consulta direttamente le pagine istituzionali ASL5 del Presidio Ospedaliero, la rubrica dei contatti e, quando riesce a identificare il reparto, le relative pagine di reparto e contatto. Gli orari generali sono distinti per Sant'Andrea, San Bartolomeo e San Nicolò; le eccezioni note vengono mantenute separate.

Se la pagina di reparto non riporta un orario specifico, l'assistente distingue l'orario generale da quello del reparto e invita a contattare il reparto. I numeri sono mostrati con l'etichetta pubblicata da ASL5 (Reparto, Segreteria, Accettazione, Ambulatorio o Coordinatore infermieristico). Se non risulta un recapito diretto pubblicato, viene indicato il centralino ospedaliero **0187 5331**. Le risposte includono i collegamenti alle pagine ASL5 consultate.

Le pagine vengono recuperate al momento della domanda con normali richieste HTTPS dal Worker; non sono usati servizi a pagamento o motori di ricerca esterni per questa funzione.


I numeri telefonici restituiti dall'assistente sono resi selezionabili con collegamento `tel:` per avviare la chiamata dai dispositivi compatibili.


## Interfaccia semplificata 2.8.0

L'interfaccia mette la chat al centro della schermata. La navigazione per argomenti, i numeri utili e i collegamenti istituzionali sono raccolti in un pannello secondario espandibile sotto la conversazione; la schermata iniziale non mostra più colonne laterali o schede informative concorrenti. Il campo di domanda e la conversazione hanno più spazio sia su desktop sia su smartphone.


## Chat aggiornata 2.9.0

- Messaggi utente e assistente con bolle e gerarchia visiva più chiara.
- Orario locale associato a ogni messaggio.
- Indicatore animato mentre l'assistente sta preparando la risposta.
- Compositore sticky con fondo sfumato e supporto alle safe-area degli smartphone.
- Area di scrittura ottimizzata per tastiera mobile e touch.


## Conversazione contestuale 2.10.0

- L'assistente interpreta le risposte brevi rispetto all'ultima domanda di chiarimento, mantenendo prestazione, percorso e dettagli già comunicati.
- Per domande su primari, direttori e responsabili, consulta l'organizzazione dipartimentale ASL5 e le schede del reparto; per incarichi e nomine aggiunge una ricerca Google News RSS costruita con il solo nome del reparto e parole-chiave generiche di ruolo.
- La selezione delle schede locali considera anche i messaggi precedenti quando l'assistente ha posto una domanda, così una risposta come “prescrizione medica” resta collegata alla prestazione iniziale.
- Il contesto conversazionale inviato al Worker comprende fino a 12 messaggi recenti ed è mantenuto soltanto nella sessione aperta; non viene salvato in un archivio personale.
- Aggiunta la scheda ASL5 per mammografia e screening, che distingue il programma su invito dal percorso con prescrizione e separa il call center screening dai canali CUP.


## Ricerca mirata e layout fisso 2.10.1

- Le domande su primari, direttori e responsabili di reparto attivano una ricerca istituzionale ASL5: organizzazione dipartimentale e, dove disponibile, scheda reparto e staff.
- Per le stesse domande viene aggiunta una ricerca Google News RSS costruita con il nome del reparto riconosciuto e termini generici sull'incarico. Il testo completo della domanda non viene inoltrato al motore di ricerca.
- Le fonti istituzionali e giornalistiche vengono mostrate insieme; in caso di nomi discordanti, il modello deve segnalare la discrepanza e le date note, senza spacciare un dato contraddittorio per certezza.
- L'interfaccia occupa l'altezza del viewport: header con collegamento al sito ufficiale e footer/versione restano sempre visibili. Il documento non scorre verticalmente; scorrono soltanto i messaggi nella chat e, quando aperto, il pannello Altre informazioni.


## Citazioni esterne 2.10.2

- Le fonti inviate al modello sono restituite al client fino a 20 elementi, per includere anche le domande combinate con più pagine istituzionali e fino a 9 risultati RSS.
- La chat mostra separatamente “Fonti istituzionali ASL5” e “Notizie e fonti esterne”. La numerazione dei collegamenti rimane quella usata dalle citazioni [n] nella risposta.
- Il prompt richiede citazioni nel testo quando una notizia sostiene informazioni su nomine, trasferimenti o cambi di direzione.
- Le domande combinate su orari e titolari di reparto attivano anche la ricerca giornalistica mirata.

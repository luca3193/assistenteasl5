# Assistente ASL5 2.12.8

Applicazione web indipendente e installabile (PWA), realizzata con HTML, CSS e JavaScript vanilla. Non richiede Android Studio né Android SDK.

## Applicazione web

- Interfaccia responsive desktop e smartphone.
- Guida locale con categorie, risposte e collegamenti alle pagine istituzionali ASL5.
- Chat conversazionale collegata a Cloudflare Workers AI (Gemma 4 26B A4B), con continuità del contesto nella sessione, riconoscimento delle risposte brevi e fonti locali selezionate usando anche i passaggi precedenti.
- Le richieste su professionisti, specialità, prestazioni e prezzi della Libera Professione vengono inoltrate al motore AI e al tariffario ufficiale; la scheda locale resta dedicata ai recapiti generali.
- Consultazione di feed RSS pubblici (Google News e Il Secolo XIX – La Spezia) senza API key e senza crediti AI Gateway; i link alle notizie utilizzate vengono mostrati nella risposta.
- Priorità alle fonti istituzionali per procedure e indicazioni operative; testate giornalistiche come fonti secondarie per notizie e contesto.
- Contesto organizzativo ricavato dal Piano Organizzativo Aziendale ASL5 (aggiornamento febbraio 2025), passato al modello solo per domande sull'organigramma e sulle afferenze; non crea una schermata o un elenco consultabile.\n- Dettatura vocale progressiva in italiano: visualizza il testo mentre parli, consente di interrompere e riprendere l'ascolto, aggiunge la voce al testo già scritto e lascia manuale l'invio della domanda. La compatibilità dipende dal browser. Copia e condivisione dell'intera conversazione restano disponibili.
- Scheda e risposta deterministica per la Libera Professione intramoenia: numero dedicato 0187 604888, orari, e-mail e sportelli ASL5.
- Installazione come PWA e cache offline dell'interfaccia.
- Pulsante nell’app installata per controllare gli aggiornamenti del service worker e applicarli senza disinstallare/reinstallare la PWA.
- Le domande non vengono salvate in un account o in un archivio personale.

## Libera Professione intramoenia: ricerca in chat

La chat AI può consultare il tariffario ufficiale ASL5 e rispondere a domande su professionisti, qualifiche, prestazioni, tariffe, sedi, giorni e fasce orarie.

Il workflow Cloudflare scarica il PDF istituzionale "Elenco dei professionisti esercitanti l'attività di Libera Professione Intramuraria" e genera, prima del deploy, il modulo temporaneo `libera-professione-data.js`. L'estrazione usa `pdfplumber` sulle tabelle del PDF; il deploy viene interrotto se il documento non restituisce un numero minimo di righe valide. Il modulo generato viene incluso nel bundle del Worker e non è un file statico pubblicato su GitHub Pages.

Il documento attualmente integrato è aggiornato al **16/11/2026**. La chat deve sempre dichiarare la data del tariffario e non deve presentare le fasce orarie come disponibilità in tempo reale. Per verificare e prenotare una prestazione, il canale dedicato ASL5 è **0187 604888**, dal lunedì al venerdì 8:00–13:00 e 14:00–17:00; email `liberaprofessione@asl5.liguria.it`.

Il workflow dipende dal PDF ufficiale e da `scripts/build_libera_professione_data.py`. Se ASL5 sostituisce il documento con un nuovo URL o una diversa struttura tabellare, aggiornare lo script e verificare il numero di righe estratte prima di distribuire.

## Aggiornamento automatico del tariffario Libera Professione

Il workflow Cloudflare controlla ogni giorno la pagina ufficiale [ASL5 – Libera Professione](https://www.asl5.liguria.it/PerilCittadino/LiberaProfessione.aspx), individua nella tabella Documenti la riga "Elenco dei professionisti esercitanti l'attività di Libera Professione Intramuraria", legge la data di modifica e recupera il collegamento Download effettivo. Non utilizza un URL PDF fissato nel codice.

Quando la data pubblicata è successiva all'ultima versione acquisita, oppure cambia il collegamento del PDF, il workflow scarica il documento, estrae le tabelle e ridistribuisce il Worker con i nuovi dati. La versione acquisita è registrata in `.github/libera-professione-version.json`. Se il documento non viene trovato, il PDF non è valido o l'estrazione risulta incompleta, il deploy viene interrotto per sicurezza e resta attiva la versione precedente.

Il controllo pianificato viene eseguito ogni giorno alle 05:15 UTC (06:15 in Italia durante l'ora solare). Non viene effettuato un deploy se il documento non è cambiato.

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

### Contesto organizzativo e rubrica interna

Il Worker include il funzionigramma ASL5 (aggiornamento febbraio 2025) solo per domande su dipartimenti, strutture e afferenze organizzative. È una fotografia storica e non prova i titolari attuali degli incarichi.

La rubrica telefonica interna è conservata separatamente in Workers KV privato. Non è inserita nel repository, nel JavaScript pubblico o nel contesto della chat pubblica.

## Accesso interno senza schermata di login

L'app prova automaticamente `/staff/chat`. Il Worker controlla l'indirizzo IP pubblico della richiesta tramite `CF-Connecting-IP` e lo confronta con il Secret `ASL5_INTERNAL_IP_CIDRS`. Il nome del Secret è dichiarato in `[secrets].required` in `wrangler.toml`, così Wrangler lo verifica durante il deploy. Non viene mostrata nessuna schermata di login. Se il dispositivo si trova fuori dagli IP autorizzati, l'app ripiega su `/chat` e la rubrica non viene consultata.

Per l'attivazione, imposta in Cloudflare Workers & Pages → Assistente ASL5 AI → Settings → Variables and Secrets un **Secret** chiamato `ASL5_INTERNAL_IP_CIDRS`, con l'IP/CIDR pubblico della rete aziendale (ad esempio `203.0.113.42/32`, solo come formato di esempio). In alternativa, da terminale autenticato con Wrangler: `npx wrangler secret put ASL5_INTERNAL_IP_CIDRS`. Non usare IP locali `10.x.x.x` o `192.168.x.x`: serve l'IP pubblico di uscita, da rilevare da un computer collegato alla rete ASL5 o da chiedere al personale IT. Il valore non va inserito in GitHub né in `wrangler.toml`.

Facoltativamente, `ASL5_DIRECTORY_ADMIN_IP_CIDRS` può restringere gli upload a una rete/IP amministrativa più specifica. Se è vuota, ogni IP autorizzato alla consultazione può anche importare un nuovo indice.

### Archivio privato Workers KV

Il namespace Workers KV `ASL5_DIRECTORY` è già stato creato e il suo binding è configurato in `wrangler.toml`. Il piano Free di Workers KV include 1 GB di archiviazione e supporta valori fino a 25 MiB. Il PDF originale (circa 13,3 MB) e l'indice JSON vengono salvati come due chiavi separate: `directory-source.pdf` e `directory:v1`. Il namespace non è esposto da GitHub Pages e non ha un endpoint pubblico di lettura.

La pagina di caricamento `https://assistente-asl5-ai.lucameo3193.workers.dev/staff/directory/upload` sarà raggiungibile soltanto quando `ASL5_INTERNAL_IP_CIDRS` è configurata e il dispositivo si trova sulla rete autorizzata. Carica l'indice JSON generato e il PDF originale. L'AI cerca nel JSON le voci più pertinenti e passa al modello al massimo 8 risultati; il PDF viene conservato come documento sorgente e non viene restituito agli utenti.

L'indice contiene 2.813 righe estratte automaticamente dalle 69 pagine del PDF; ogni voce conserva il numero di pagina d'origine. Prima di considerare definitivi i recapiti, controllare le righe originali. La rubrica non viene committata nel repository né inclusa nel JavaScript pubblico. Il percorso `/staff/chat` conserva l'accesso completo solo dalla rete autorizzata. Il percorso pubblico `/chat` può consultare lo stesso indice esclusivamente per restituire contatti organizzativi filtrati: reparto/funzione, sede e numeri telefonici convertiti; non restituisce nominativi, cellulari personali, numeri interni originali o il PDF.

Per i contatti restituiti dal percorso pubblico, il Worker converte gli interni di quattro cifre secondo queste regole: `2xxx` diventa `0187604` + le ultime tre cifre (esempio `2582` → `0187604582`); `3xxx`, `4xxx` e `5xxx` diventano `018753` + l'interno completo (esempi `3310` → `0187533310`, `4132` → `0187534132`, `5403` → `0187535403`). Gli altri formati non vengono esposti come numeri pubblici. La ricerca pubblica richiede una corrispondenza con il reparto/funzione o con un interno esatto: la sola coincidenza della sede (ad esempio “Sarzana”) non basta a selezionare un contatto. Per richieste sul Centro Antidiabetico di Sarzana, il Worker incrocia la voce “Infermeria CAD” del PDF con la pagina ASL5 “Malattie Endocrine e Metaboliche”: quando i dati coincidono, presenta il recapito diretto del servizio 0187 604712 separandolo dal centralino generale dell'Ospedale San Bartolomeo 0187 5331. Non riutilizza numeri comparsi nelle risposte precedenti. Per le richieste di recapito diretto di un reparto, il Worker identifica la scheda nella rubrica pubblica ASL5, legge la riga “Reparto” della pagina ufficiale e confronta i numeri con le estensioni convertite dalle voci pertinenti del PDF privato. Le abbreviazioni telefoniche (ad esempio “/ 838”) vengono completate solo quando la pagina riporta anche un numero principale da cui ricavare il prefisso. Il riscontro con il PDF viene dichiarato solo per i numeri effettivamente coincidenti. Le risposte brevi di chiarimento, come una sede o la parola “reparto”, vengono unite alle precedenti domande dell'utente per mantenere il contesto della ricerca.

## Privacy e limiti

La dettatura usa l'API di riconoscimento vocale del browser. A seconda del browser, l'audio potrebbe essere elaborato da un servizio remoto del fornitore del browser; non viene inviato come audio al Worker ASL5. Al Worker viene trasmesso il testo riconosciuto soltanto quando l'utente preme Invia. La dettatura può non essere disponibile offline e varia in base al browser e ai suoi permessi.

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


### Ricerca numero della Casa della Comunità di Luni

Per una richiesta sul numero della Casa della Comunità Spoke di Luni, il Worker consulta la scheda istituzionale specifica e risponde in modo deterministico. La scheda ASL5 indica l'indirizzo Via della Madonnina 101 e gli orari, ma non pubblica un recapito telefonico diretto; in questo caso l'assistente fornisce soltanto il recapito generale aziendale riportato dal sito (0187 5331), distinguendolo dal numero diretto della sede. Le domande complete su una nuova struttura o servizio non vengono mescolate automaticamente con richieste precedenti: il contesto viene ricostruito soltanto per risposte brevi di chiarimento.


## Gestione dei nuovi argomenti 2.12.2

- Il pulsante **Nuovo argomento** chiude il filo corrente, svuota i messaggi e azzera il contesto usato dall'assistente. Se è in corso una risposta, la richiesta viene annullata: il messaggio della conversazione precedente non può ricomparire dopo il reset.
- La selezione di una categoria avvia un argomento separato.
- Quando l'utente introduce una nuova sede o un nuovo servizio, l'applicazione apre automaticamente un nuovo argomento e avvisa che il contesto precedente è stato escluso.
- Il backend mantiene il contesto per risposte brevi di chiarimento (ad esempio la sede o il tipo di reparto richiesto), ma invia al modello soltanto l'ultimo messaggio quando rileva un cambio di località o di servizio.
- Le richieste sulla sede ASL5 di Brugnato vengono verificate sulla pagina ufficiale CUP/Anagrafe e sulla pagina del Distretto 17. Il numero 0187 534800 è attribuito allo sportello PUA/Anagrafe di Via Bertucci 27, non indistintamente a tutti i servizi della sede.


## Orientamento intelligente dai problemi di salute ai servizi ASL5 2.12.3

La chat può riconoscere alcune patologie e condizioni nominate dall'utente e collegarle alle prestazioni e alle strutture pubblicate da ASL5. Non produce diagnosi, non stabilisce quali esami una persona debba eseguire e non indica terapie.

Percorsi iniziali verificati:
- **Psoriasi:** Dermatologia, Ospedale San Bartolomeo di Sarzana. La pagina ASL5 elenca l'Ambulatorio psoriasi e fototerapia con prenotazione interna; le visite dermatologiche cliniche programmate sono indicate con CUP.
- **Sifilide e altre IST:** Malattie Infettive, Ospedale San Bartolomeo di Sarzana. La pagina degli ambulatori include le infezioni a trasmissione sessuale e indica la prenotazione diretta in segreteria per le visite infettivologiche programmate. Il Laboratorio Analisi descrive attività microbiologica e sierologica, ma l'assistente non nomina test specifici che la pagina non conferma.
- **HIV ed epatiti virali:** Malattie Infettive, Ospedale San Bartolomeo di Sarzana. La pagina degli ambulatori elenca l'infezione da HIV e le epatiti tra le attività. La segreteria è il canale pubblicato per le visite infettivologiche programmate; il Laboratorio Analisi descrive attività microbiologiche e sierologiche, senza che la pagina indichi un esame specifico per il singolo caso.
- **Uretrite:** Urologia, Ospedale San Bartolomeo di Sarzana. La pagina degli ambulatori elenca i tamponi uretrali con prenotazione CUP; l'assistente li presenta come prestazione pubblicata, non come esame automaticamente necessario. Se la richiesta riguarda un'IST, può affiancare il percorso di Malattie Infettive.

Il motore recupera al momento della domanda le schede ASL5 associate all'intento riconosciuto e mostra i collegamenti alle pagine consultate. Può gestire più condizioni nella stessa domanda. Se le pagine istituzionali non sono raggiungibili, dichiara il limite invece di inventare una sede o una prestazione. Le condizioni non ancora incluse nel catalogo continuano a seguire la normale ricerca informativa; il catalogo è estendibile con nuovi sinonimi, prestazioni e fonti ufficiali verificate. Quando l'assistente propone di fornire recapiti o modalità di prenotazione, riconosce le risposte affermative ("sì", "certo", "va bene") e le richieste successive ("come prenoto?", "mi dai il numero?") come prosecuzione dello stesso percorso. Recupera quindi le pagine contatti e restituisce i recapiti con la loro etichetta e la modalità di accesso specifica. Un rifiuto ("no") chiude invece il passaggio senza ripetere la risposta iniziale.

Per la privacy, l'interfaccia invita a indicare solo il nome della patologia o del servizio, senza dati identificativi, referti o dettagli clinici personali. Il percorso deterministico non invia il contenuto clinico riconosciuto al modello generativo.

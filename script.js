'use strict';

// La schermata iniziale si chiude da sola; il pulsante permette di entrare subito.
const bootOpenButton = document.getElementById('bootOpenButton');
if (bootOpenButton) {
  bootOpenButton.addEventListener('click', () => document.body.classList.add('boot-dismissed'));
}


/*
 * Assistente ASL5 2.12.9
 * La guida locale alimenta la chat Cloudflare AI con schede e collegamenti verificati.
 * Aggiornare le informazioni solo dopo verifica sulle pagine istituzionali.
 */
const KNOWLEDGE_BASE = [
  {
    id: 'libera-professione', title: 'Libera professione intramoenia (ALPI)', category: 'Prenotazioni e prestazioni a pagamento',
    keywords: ['libera professione', 'libero professionale', 'attività libero professionale', 'intramoenia', 'intra moenia', 'alpi', 'visite a pagamento', 'prestazioni a pagamento', 'prenotazione libera professione', 'numero libera professione'],
    paragraphs: [
      'Per prenotare visite ed esami in libera professione intramoenia presso ASL5, il numero dedicato è 0187 604888. Il servizio telefonico è attivo dal lunedì al venerdì, dalle 8:00 alle 13:00 e dalle 14:00 alle 17:00.',
      'In alternativa, puoi scrivere a liberaprofessione@asl5.liguria.it lasciando il tuo recapito telefonico: gli operatori potranno ricontattarti.',
      'ASL5 indica due sportelli dedicati: Ospedale San Bartolomeo di Sarzana, piano 0 – accettazione; Ospedale Sant’Andrea di La Spezia, piano terra – Sportello Attenzione al Pubblico. Gli sportelli sono aperti nel pomeriggio dalle 14:00 alle 19:00 per prenotazioni e pagamenti.',
      'La libera professione intramoenia è un percorso distinto dal CUP regionale per le prestazioni con ticket: riguarda prestazioni a pagamento e consente di scegliere lo specialista senza impegnativa del Servizio Sanitario Nazionale.'
    ],
    links: [{label:'Libera Professione intramoenia – ASL5', url:'https://www.asl5.liguria.it/PerilCittadino/LiberaProfessione.aspx'}],
    source: 'ASL5 Spezzino · Libera Professione intramoenia (pagina aggiornata 09/01/2026)'
  },
  {
    id: 'cup-prenotazioni', title: 'Prenotare visite ed esami: CUP', category: 'Prenotazioni e CUP',
    keywords: ['prenotare', 'prenotazione', 'prenotazioni', 'cup', 'visita', 'visite', 'esame', 'esami', 'appuntamento', 'telefono', 'numero', 'sportello', 'farmacia', 'ricetta', 'impegnativa'],
    paragraphs: [
      'Per prenotare visite specialistiche ed esami puoi utilizzare il Numero Unico Regionale CUP: 010 5383400. La pagina ASL5 indica il servizio telefonico dal lunedì al venerdì, dalle 8:00 alle 18:00.',
      'Tieni a portata di mano la ricetta/impegnativa e la tessera sanitaria. Alcune prestazioni richiedono una pre-prenotazione del medico di famiglia o seguono percorsi dedicati: verifica sempre le istruzioni della singola prestazione.',
      'La prenotazione può essere effettuata anche presso gli sportelli CUP aziendali e, per le prestazioni ammesse, nelle farmacie abilitate.'
    ],
    links: [{label:'Modalità di prenotazione e punti CUP', url:'https://www.asl5.liguria.it/PerilCittadino/Prenotazioniticketesenzioni/Modalit%C3%A0prenotazione-punticup.aspx'}],
    source: 'ASL5 Spezzino · Modalità di prenotazione - punti CUP'
  },
  {
    id: 'disdetta', title: 'Disdire un appuntamento', category: 'Prenotazioni e CUP',
    keywords: ['disdire', 'disdico', 'disdetta', 'disdettere', 'annullare', 'annullo', 'annullamento', 'cancellare', 'cancellazione', 'spostare', 'spostamento', 'appuntamento', 'non posso', 'assenza', 'mancata disdetta', 'recupero ticket', 'prenoto salute', 'salute simplex'],
    paragraphs: [
      'Per evitare il recupero del ticket in caso di mancata presentazione, l’avviso specifico ASL5 “Recupero del ticket per mancata disdetta”, pubblicato il 22/07/2025, indica di disdire almeno 2 giorni lavorativi prima dell’erogazione della prestazione, escludendo il giorno dell’appuntamento. È consigliabile conservare la ricevuta di avvenuta disdetta.',
      'ASL5 indica questi canali per disdire: Numero Unico Regionale CUP 010 5383400, dal lunedì al venerdì dalle 8:00 alle 18:00 (festivi esclusi); portale Prenoto Salute, senza necessità di SPID o CIE; app Salute Simplex; sportelli CUP ASL5 e farmacie aderenti al sistema CUP.',
      'Attenzione: la pagina generale “Pagamento ticket” riporta ancora un’indicazione di 24 ore, in contrasto con l’avviso specifico più recente del 22/07/2025. Per evitare il recupero del ticket, segui la scadenza di almeno 2 giorni lavorativi indicata nell’avviso specifico. Se l’appuntamento è vicino o hai dubbi sul tuo caso, contatta il CUP e conserva la prova della disdetta.',
      'L’avviso ASL5 precisa che il recupero del ticket per mancata disdetta può riguardare anche chi è esente, salvo i casi di giustificato motivo o le eccezioni indicate dall’Azienda.'
    ],
    links: [
      {label:'Avviso ASL5 – Recupero del ticket per mancata disdetta (22/07/2025)', url:'https://www.asl5.liguria.it/Home/RECUPERODELTICKETPERMANCATADISDETTA.aspx'},
      {label:'Portale Prenoto Salute', url:'https://prenotosalute.regione.liguria.it/'},
      {label:'Pagamento ticket – pagina generale ASL5', url:'https://www.asl5.liguria.it/PerilCittadino/Prenotazioniticketesenzioni/Pagamentoticket.aspx'}
    ],
    source: 'ASL5 Spezzino · Recupero del ticket per mancata disdetta (22/07/2025) e Pagamento ticket' 
  },
  {
    id: 'ticket', title: 'Pagamento del ticket', category: 'Ticket e pagamenti',
    keywords: ['ticket', 'pagare', 'pagamento', 'pagamenti', 'costo', 'ricevuta', 'pago', 'pagopa', 'cassa', 'sportello', 'farmacia'],
    paragraphs: [
      'ASL5 indica diverse modalità di pagamento: sportelli CUP, uffici di accettazione abilitati, servizio online Ticket web, casse automatiche e altri canali descritti nella pagina istituzionale.',
      'Le modalità disponibili possono dipendere dalla prestazione e dalla sede. Controlla la pagina ufficiale prima di recarti allo sportello.'
    ],
    links: [{label:'Modalità di pagamento e disdetta', url:'https://www.asl5.liguria.it/PerilCittadino/Prenotazioniticketesenzioni/pagamentoticket.aspx'}],
    source: 'ASL5 Spezzino · Pagamento ticket'
  },
  {
    id: 'esenzioni', title: 'Esenzione dal ticket', category: 'Esenzioni',
    keywords: ['esenzione', 'esenzioni', 'esente', 'ticket', 'reddito', 'patologia', 'invalidità', 'invalidita', 'codice', 'revoca', 'certificato'],
    paragraphs: [
      'Le condizioni e le modalità per richiedere o gestire un’esenzione dipendono dalla tipologia di esenzione e dalla documentazione prevista.',
      'ASL5 pubblica una pagina dedicata con indicazioni per i cittadini, recapiti territoriali e modulistica collegata. Per evitare indicazioni non aggiornate, consulta direttamente quella pagina.'
    ],
    links: [{label:'Esenzione ticket – informazioni ASL5', url:'https://www.asl5.liguria.it/PerilCittadino/Prenotazioniticketesenzioni/esenzioneticket.aspx'}],
    source: 'ASL5 Spezzino · Esenzione ticket'
  },
  {
    id: 'cistoscopia', title: 'Cistoscopia: Urologia a Sarzana', category: 'Esami e ambulatori specialistici',
    keywords: ['cistoscopia', 'cistoscopie', 'cistoscopia transuretrale', 'cistoscopico', 'vescica', 'urologia', 'urologo', 'ambulatorio urologia', 'endoscopia vescicale', 'esame urologico', 'esame vescica', 'dove fare cistoscopia'],
    paragraphs: [
      'La cistoscopia è un esame urologico. ASL5 indica che le cistoscopie programmate si svolgono nell’attività ambulatoriale di Urologia dell’Ospedale San Bartolomeo di Sarzana, Padiglione 0.',
      'Per le cistoscopie programmate la pagina ASL5 indica la prenotazione tramite CUP. Puoi contattare il Numero Unico Regionale CUP al 010 5383400, dal lunedì al venerdì dalle 8:00 alle 18:00.',
      'Sede: Ospedale San Bartolomeo, Via Cisa, località Santa Caterina, Sarzana. Prima di recarti in ospedale, verifica eventuali indicazioni riportate sulla prenotazione.'
    ],
    links: [
      {label:'Urologia ASL5 – sede e reparto', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto.aspx?rid=67'},
      {label:'Urologia – ambulatori e cistoscopie (prenotazione CUP)', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto/Profili.aspx?lid=3&rid=67'},
      {label:'Ospedale San Bartolomeo – sede e contatti', url:'https://www.asl5.liguria.it/PerilCittadino/Ospedale.aspx'}
    ],
    source: 'ASL5 Spezzino · Urologia, ambulatori e Presidio ospedaliero'
  },
  {
    id: 'cardiologia-esami', title: 'Esami cardiologici: ECG, Holter ed ecocardiogramma', category: 'Esami e ambulatori specialistici',
    keywords: ['ecg', 'elettrocardiogramma', 'elettrocardiografia', 'holter', 'holter cardiaco', 'holter pressorio', 'ecocardiogramma', 'ecocardiografia', 'ecocardio', 'ecostress', 'ecocardiogramma da stress', 'elettrocardiogramma da sforzo', 'ecg da sforzo', 'test da sforzo', 'ergometria', 'aritmologia'],
    paragraphs: [
      'ECG, ecocardiografia, ECG dinamico Holter ed ECG da sforzo rientrano nell’attività strumentale ambulatoriale della Cardiologia ASL5. La pagina ASL5 indica la prenotazione tramite CUP per queste prestazioni.',
      'La sede della Cardiologia è l’Ospedale Sant’Andrea di La Spezia, Padiglione 2. L’ambulatorio di Ergometria è prenotabile tramite CUP; per l’ambulatorio di Aritmologia la pagina indica invece una modalità di prenotazione diretta.',
      'Per prenotare le prestazioni cardiologiche indicate tramite CUP puoi chiamare il Numero Unico Regionale 010 5383400, dal lunedì al venerdì dalle 8:00 alle 18:00. Segui sempre la sede riportata sulla prenotazione.'
    ],
    links: [
      {label:'Cardiologia ASL5 – sede e attività', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto.aspx?rid=12'},
      {label:'Cardiologia – ambulatori e modalità di prenotazione', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto/Profili.aspx?lid=3&rid=12'},
      {label:'Modalità di prenotazione CUP', url:'https://www.asl5.liguria.it/PerilCittadino/Prenotazioniticketesenzioni/Modalit%C3%A0prenotazione-punticup.aspx'}
    ],
    source: 'ASL5 Spezzino · Cardiologia e Cardiologia - Ambulatori'
  },
  {
    id: 'gastro-endoscopia', title: 'Gastroscopia e colonscopia: Gastroenterologia', category: 'Esami e ambulatori specialistici',
    keywords: ['gastroscopia', 'gastroscopie', 'esofagogastroduodenoscopia', 'esofago gastro duodenoscopia', 'egds', 'colonscopia', 'colonscopie', 'colonscopia con biopsia', 'endoscopia digestiva', 'endoscopia gastrointestinale', 'polipectomia intestinale', 'gastroenterologia'],
    paragraphs: [
      'Gastroscopia (esofago-gastro-duodenoscopia) e colonscopia sono indicate da ASL5 tra gli esami endoscopici di primo livello erogati in regime ambulatoriale dalla Gastroenterologia. La pagina degli ambulatori indica la prenotazione tramite CUP.',
      'La sede della Gastroenterologia è l’Ospedale Sant’Andrea di La Spezia, Padiglione 6.',
      'Per gli esami endoscopici di primo livello puoi chiedere la prenotazione tramite il Numero Unico Regionale CUP 010 5383400, dal lunedì al venerdì dalle 8:00 alle 18:00. Alcuni percorsi particolari, come gli approfondimenti di screening o le procedure operative, possono seguire un iter diverso: fai riferimento alle istruzioni ricevute.'
    ],
    links: [
      {label:'Gastroenterologia ASL5 – attività e sede', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto.aspx?rid=32'},
      {label:'Gastroenterologia – ambulatori e attività endoscopica', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto/Profili.aspx?lid=3&rid=32'},
      {label:'Consensi informati Gastroenterologia', url:'https://www.asl5.liguria.it/ChiSiamo/RiskManagement/ConsensiInformati/GASTROENTEROLOGIA.aspx'}
    ],
    source: 'ASL5 Spezzino · Gastroenterologia e Gastroenterologia - Ambulatori'
  },
  {
    id: 'pneumologia-esami', title: 'Spirometria e prove respiratorie: Pneumologia', category: 'Esami e ambulatori specialistici',
    keywords: ['spirometria', 'spirometrie', 'spirometria semplice', 'spirometria globale', 'spirometria con volume residuo', 'prova broncodilatazione', 'test broncodilatazione', 'diffusione co', 'dlco', 'emogasanalisi', 'polisonnografia', 'polisonnogramma', 'saturimetria notturna', 'pneumologia', 'broncoscopia', 'videobroncoscopia'],
    paragraphs: [
      'La Pneumologia ASL5 esegue esami di funzionalità respiratoria. La pagina degli ambulatori indica la prenotazione tramite CUP per spirometria semplice o con volume residuo, diffusione del CO, spirometria con test di broncodilatazione ed emogasanalisi arteriosa.',
      'La sede della Pneumologia è l’Ospedale San Bartolomeo di Sarzana, Padiglione 0.',
      'Per le prestazioni indicate come CUP puoi chiamare il Numero Unico Regionale 010 5383400, dal lunedì al venerdì dalle 8:00 alle 18:00. Alcuni esami specialistici, come la broncoscopia, richiedono una visita o una valutazione dello specialista e seguono una prenotazione diretta.'
    ],
    links: [
      {label:'Pneumologia ASL5 – sede e attività', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto.aspx?rid=53'},
      {label:'Pneumologia – ambulatori, esami e prenotazioni', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto/Profili.aspx?lid=3&rid=53'},
      {label:'Modalità di prenotazione CUP', url:'https://www.asl5.liguria.it/PerilCittadino/Prenotazioniticketesenzioni/Modalit%C3%A0prenotazione-punticup.aspx'}
    ],
    source: 'ASL5 Spezzino · Pneumologia e Pneumologia - Ambulatori'
  },
  {
    id: 'neurologia-esami', title: 'EEG ed elettromiografia: Neurologia', category: 'Esami e ambulatori specialistici',
    keywords: ['eeg', 'elettroencefalogramma', 'elettroencefalografia', 'elettromiografia', 'emg', 'potenziali evocati', 'p.e.', 'doppler neurologico', 'neurologia', 'elettromiografico'],
    paragraphs: [
      'ASL5 elenca tra le attività ambulatoriali della Neurologia l’ambulatorio EEG, l’ambulatorio EMG e potenziali evocati (P.E.) e l’ambulatorio Doppler.',
      'La sede della Neurologia è l’Ospedale Sant’Andrea di La Spezia, Padiglione 6.',
      'La pagina istituzionale consultata conferma gli ambulatori e la sede, ma non specifica per tutte queste prestazioni la modalità di prenotazione. Controlla la prescrizione e chiedi al CUP quale percorso è previsto per il singolo esame, senza presumere che sia sempre una prenotazione CUP ordinaria.'
    ],
    links: [
      {label:'Neurologia ASL5 – attività e sede', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto.aspx?rid=41'},
      {label:'Modalità di prenotazione CUP', url:'https://www.asl5.liguria.it/PerilCittadino/Prenotazioniticketesenzioni/Modalit%C3%A0prenotazione-punticup.aspx'}
    ],
    source: 'ASL5 Spezzino · Neurologia'
  },
  {
    id: 'oftalmologia-esami', title: 'OCT, pachimetria e altri esami oculistici', category: 'Esami e ambulatori specialistici',
    keywords: ['oct', 'tomografia a coerenza ottica', 'pachimetria', 'fluorangiografia', 'perimetria', 'schermo di hess', 'topografia corneale', 'microscopia endoteliale', 'conta cellule corneali', 'ecografia oculare', 'oftalmologia', 'esame oculistico'],
    paragraphs: [
      'La pagina ASL5 di Oftalmologia indica tra gli esami ambulatoriali la fluorangiografia, l’OCT e la pachimetria, prenotabili tramite CUP. Altri esami, come perimetria, schermo di Hess e topografia corneale, possono richiedere prima una visita specialistica e la successiva prenotazione diretta presso l’ambulatorio ortottico.',
      'La sede dell’Oftalmologia è l’Ospedale San Bartolomeo di Sarzana, Padiglione 0.',
      'Per OCT, pachimetria e fluorangiografia puoi contattare il CUP al 010 5383400, dal lunedì al venerdì dalle 8:00 alle 18:00. Per gli altri esami segui il percorso indicato dallo specialista.'
    ],
    links: [
      {label:'Oftalmologia ASL5 – sede e reparto', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto.aspx?rid=43'},
      {label:'Oftalmologia – ambulatori ed esami', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto/Profili.aspx?lid=3&rid=43'},
      {label:'Modalità di prenotazione CUP', url:'https://www.asl5.liguria.it/PerilCittadino/Prenotazioniticketesenzioni/Modalit%C3%A0prenotazione-punticup.aspx'}
    ],
    source: 'ASL5 Spezzino · Oftalmologia e Oftalmologia - Ambulatori'
  },
  {
    id: 'radiologia-esami', title: 'Radiografie, ecografie, TAC e risonanze', category: 'Esami e ambulatori specialistici',
    keywords: ['rx', 'radiografia', 'radiografie', 'radiologia', 'tac', 'tc', 'tomografia computerizzata', 'risonanza magnetica', 'rm', 'rmn', 'eco color doppler', 'ecografia', 'ecografie', 'ecografia addome', 'ecografia addominale', 'ecografia tiroide', 'ecografia renale', 'ecografia muscolo scheletrica', 'diagnostica per immagini'],
    paragraphs: [
      'ASL5 distribuisce la diagnostica per immagini in più sedi. La pagina della Radiodiagnostica elenca radiologia, ecografia, TC e RM al Sant’Andrea di La Spezia (Padiglione centrale, primo piano); radiologia, ecografia e TC al Padiglione 2 “Da Pozzo” per le attività indicate; radiologia, ecografia, TC e RM al San Bartolomeo di Sarzana (piano terra); radiologia ed ecografia al San Nicolò di Levanto (piano terra).',
      'La stessa pagina distingue i punti di erogazione e non significa che ogni esame sia eseguibile in ogni sede. Per scegliere correttamente occorre conoscere il tipo di indagine e seguire la sede indicata nella prenotazione.',
      'Dimmi quale esame devi fare (ad esempio RX torace, ecografia addome, TAC o risonanza magnetica) e, se indicato nella prescrizione, la parte del corpo: posso aiutarti a individuare la sede documentata senza attribuire automaticamente tutti gli esami allo stesso ospedale.'
    ],
    links: [
      {label:'Radiodiagnostica ASL5 – sedi e metodiche', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto.aspx?rid=59'},
      {label:'Presidio ospedaliero – sedi e indirizzi', url:'https://www.asl5.liguria.it/PerilCittadino/Ospedale.aspx'},
      {label:'Modalità di prenotazione CUP', url:'https://www.asl5.liguria.it/PerilCittadino/Prenotazioniticketesenzioni/Modalit%C3%A0prenotazione-punticup.aspx'}
    ],
    source: 'ASL5 Spezzino · Radiodiagnostica e Presidio ospedaliero'
  },
  {
    id: 'screening-mammografico', title: 'Mammografia e screening mammografico', category: 'Prevenzione e screening',
    keywords: ['mammografia', 'mammografie', 'screening mammografico', 'mammografico', 'mammografica', 'senologia', 'senologico', 'invito mammografia', 'lettera screening', 'lettera invito mammografia', 'prescrizione mammografia', 'impegnativa mammografia', 'mammografia con ricetta', 'mammografia prescritta'],
    paragraphs: [
      'ASL5 distingue il programma organizzato di screening mammografico dalla mammografia richiesta con prescrizione medica. La pagina dedicata allo screening, aggiornata il 27/10/2023, descrive il percorso su invito: la popolazione femminile residente in Provincia della Spezia viene invitata ogni anno nella fascia 45-49 anni e ogni due anni nella fascia 50-69 anni. La lettera riporta già sede, giorno e orario dell’appuntamento.',
      'Se la persona ha una prescrizione medica e non sta rispondendo a una lettera di invito, non bisogna trattare automaticamente la richiesta come appuntamento del programma organizzato di screening. La pagina ASL5 “Tempi d’attesa” indica che per le prestazioni diagnostiche è necessaria la richiesta del medico su ricettario regionale e riporta i canali ordinari di prenotazione: Numero Unico Regionale CUP 010 5383400 (lunedì-venerdì, 8:00-18:00), app Salute Simplex, farmacie abilitate, sportelli CUP aziendali e portale Prenoto Salute. La pagina sullo screening non specifica un iter diverso per una mammografia prescritta: non affermare che il call center dello screening sostituisca la prenotazione CUP.',
      'Per informazioni o chiarimenti sul programma di screening su invito, la pagina ASL5 pubblica il call center organizzativo 0187 534554, con possibilità di lasciare un messaggio registrato per essere richiamati. Questo recapito è riportato nella pagina aggiornata il 27/10/2023: segnala la data e invita a verificarne l’attualità se il contatto non risponde.',
      'La pagina ASL5 sullo screening descrive tre poli, assegnati in base alla residenza anagrafica: Ospedale Sant’Andrea di La Spezia, sede di Bragarina in Via Sardegna 43 e Ospedale San Bartolomeo di Sarzana. Non scegliere autonomamente la sede: fa fede quella assegnata nella lettera o comunicata in fase di prenotazione.'
    ],
    links: [
      {label:'ASL5 – Screening mammografico: inviti, sedi e call center', url:'https://www.asl5.liguria.it/PerilCittadino/PREVENZIONEESCREENING/ScreeningMammografico.aspx'},
      {label:'ASL5 – Tempi d’attesa e modalità di prenotazione', url:'https://www.asl5.liguria.it/PerilCittadino/Tempidattesa.aspx'},
      {label:'ASL5 – Senologia: attività e sede', url:'https://www.asl5.liguria.it/Home/SpecialitaServizi/Reparto.aspx?rid=62'}
    ],
    source: 'ASL5 Spezzino · Screening mammografico, Tempi d’attesa e Senologia'
  },
  {
    id: 'visite-degenti', title: 'Orari di visita ai degenti', category: 'Ospedali e reparti',
    keywords: ['orari visita', 'orario visita', 'orari di visita', 'orario di visita', 'visita ai degenti', 'visite ai degenti', 'orari reparti', 'orario reparto', 'orari reparto', 'visitare paziente', 'andare a trovare', 'parenti ricoverati', 'orari visitatori', 'accesso reparti'],
    paragraphs: [
      'ASL5 pubblica orari generali distinti per stabilimento: Sant’Andrea di La Spezia e San Bartolomeo di Sarzana, tutti i giorni dalle 12:00 alle 13:00 e dalle 17:00 alle 18:00; San Nicolò di Levanto, tutti i giorni dalle 11:30 alle 13:30 e dalle 17:30 alle 19:00.',
      'Sono pubblicate eccezioni per singoli reparti: Medicina Interna 1 – Sezione A dalle 12:30 alle 13:30; Malattie Infettive dalle 12:45 alle 14:00 e dalle 17:45 alle 19:00. Il reparto può avere ulteriori indicazioni specifiche: per questo è opportuno verificare la pagina del reparto.',
      'La pagina del Presidio ricorda che l’accesso ai reparti è riservato ai maggiori di 14 anni, secondo la Deliberazione A.Li.Sa. del 5 maggio 2023, n. 106.',
      'Per gli orari specifici l’assistente consulta la pagina ASL5 del reparto e la relativa scheda contatti. Se non trova un orario o un numero diretto utilizzabile, consiglia di contattare il reparto tramite il centralino ospedaliero 0187 5331.'
    ],
    links: [
      {label:'ASL5 – Orari generali di visita ai degenti', url:'https://www.asl5.liguria.it/PerilCittadino/Ospedale.aspx'},
      {label:'ASL5 – Rubrica contatti dei reparti', url:'https://www.asl5.liguria.it/Home/Contatto.aspx'}
    ],
    source: 'ASL5 Spezzino · Il Presidio Ospedaliero e rubrica Contatti'
  },
  {
    id: 'ospedali', title: 'Ospedali e presidi ASL5', category: 'Ospedali e sedi',
    keywords: ['ospedale', 'ospedali', 'presidio', 'sant andrea', 'sant’andrea', 'sant' + "'" + 'andrea', 'san bartolomeo', 'sarzana', 'san nicolo', 'san nicolò', 'levanto', 'ricovero', 'reparto', 'visita parenti', 'degenti'],
    paragraphs: [
      'Il Presidio Ospedaliero del Levante Ligure è articolato in tre sedi: Ospedale Sant’Andrea a La Spezia, Ospedale San Bartolomeo a Sarzana e Ospedale San Nicolò a Levanto.',
      'La pagina istituzionale riporta indirizzi, recapiti e orari di visita. Gli orari possono prevedere eccezioni per singoli reparti: verifica sempre la pagina o contatta la struttura prima di partire.'
    ],
    bullets: ['Sant’Andrea – Via Vittorio Veneto 197, La Spezia.', 'San Bartolomeo – Via Cisa, località Santa Caterina, Sarzana.', 'San Nicolò – Via N.S. della Guardia, Levanto.'],
    links: [{label:'Il Presidio Ospedaliero – sedi e orari', url:'https://www.asl5.liguria.it/PerilCittadino/Ospedale.aspx'}],
    source: 'ASL5 Spezzino · Il Presidio Ospedaliero'
  },
  {
    id: 'case-comunita', title: 'Case della Comunità', category: 'Case della Comunità',
    keywords: ['casa della comunità', 'case della comunità', 'case comunita', 'cdc', 'hub', 'spoke', 'ceparana', 'bolano', 'bragarina', 'via sardegna', 'via xxiv maggio', 'luni', 'madonnina', 'val di magra', 'distretto 17', 'distretto 18', 'distretto 19'],
    paragraphs: [
      'Le Case della Comunità sono punti di accesso ai servizi sanitari e sociosanitari territoriali. ASL5 pubblica una pagina generale e pagine specifiche per i Distretti 17, 18 e 19.',
      'Per individuare la sede corretta e consultare servizi, orari e recapiti aggiornati, apri la pagina del distretto interessato.'
    ],
    links: [
      {label:'Panoramica Case della Comunità', url:'https://www.asl5.liguria.it/PerilCittadino/CasedellaComunit%C3%A0.aspx'},
      {label:'Distretto 17', url:'https://www.asl5.liguria.it/PerilCittadino/CasedellaComunit%C3%A0/CasedellaComunit%C3%A0D17.aspx'},
      {label:'Distretto 18', url:'https://www.asl5.liguria.it/PerilCittadino/CasedellaComunit%C3%A0/CasedellaComunit%C3%A0D18.aspx'},
      {label:'Distretto 19', url:'https://www.asl5.liguria.it/PerilCittadino/CasedellaComunit%C3%A0/CasedellaComunit%C3%A0D19.aspx'}
    ],
    source: 'ASL5 Spezzino · Case della Comunità'
  },
  {
    id: 'modulistica', title: 'Modulistica aziendale', category: 'Modulistica',
    keywords: ['modulo', 'moduli', 'modulistica', 'delega', 'autocertificazione', 'rimborso', 'segnalazione', 'urp', 'richiesta', 'documento', 'scaricare'],
    paragraphs: [
      'La sezione Modulistica aziendale raccoglie i moduli pubblicati da ASL5 per diversi servizi, tra cui anagrafica sanitaria, rimborso ticket e segnalazioni all’URP.',
      'Apri la pagina ufficiale e scegli la categoria pertinente: alcuni moduli o documenti possono essere aggiornati nel tempo.'
    ],
    links: [{label:'Apri la Modulistica aziendale', url:'https://www.asl5.liguria.it/Istituzionali/Modulistica.aspx'}],
    source: 'ASL5 Spezzino · Modulistica aziendale'
  },
  {
    id: 'medici', title: 'Medici di famiglia e pediatri', category: 'Medici e pediatri',
    keywords: ['medico', 'medici', 'medico di famiglia', 'medico curante', 'pediatra', 'pediatri', 'scelta', 'revoca', 'anagrafe', 'sanitaria', 'cambio medico'],
    paragraphs: [
      'Per informazioni su medici e pediatri e sulle procedure di anagrafe sanitaria, ASL5 mette a disposizione una sezione dedicata con indicazioni per i diversi distretti.',
      'Le sedi e le modalità di accesso possono variare in base al distretto di residenza: consulta la pagina ufficiale prima di recarti allo sportello.'
    ],
    links: [{label:'Medici e Pediatri – ASL5', url:'https://www.asl5.liguria.it/PerilCittadino/MediciePediatri.aspx'}],
    source: 'ASL5 Spezzino · Medici e Pediatri'
  },
  {
    id: 'recupero', title: 'Recupero prestazioni e tempi di attesa', category: 'Liste d’attesa',
    keywords: ['liste', 'lista', 'attesa', 'attese', 'recupero', 'prestazione', 'prestazioni', 'priorità', 'priorita', 'classe', 'urgente', 'breve', 'differibile', '800185466'],
    paragraphs: [
      'ASL5 pubblica una procedura specifica per il recupero delle prestazioni quando la prenotazione CUP non rispetta i tempi previsti per le classi di priorità B e D, oppure quando il CUP non riesce a proporre una disponibilità.',
      'La pagina indica il numero verde 800 185 466, attivo dal lunedì al venerdì dalle 8:30 alle 12:30, e l’indirizzo recupero.prestazioni@asl5.liguria.it. La procedura si applica ai casi descritti nella pagina: controlla i requisiti prima di contattare lo sportello.'
    ],
    links: [{label:'Procedura Recupero Prestazioni', url:'https://www.asl5.liguria.it/Home/RECUPEROPRESTAZIONI.aspx'}],
    source: 'ASL5 Spezzino · Recupero prestazioni'
  },
  {
    id: 'contatti', title: 'Numeri e contatti istituzionali', category: 'Numeri utili',
    keywords: ['numero', 'numeri', 'contatto', 'contatti', 'telefono', 'telefonare', 'centralino', 'urp', 'pec', 'indirizzo', 'email', 'mail'],
    paragraphs: [
      'Il recapito telefonico generale pubblicato da ASL5 è 0187 5331. Per numeri diretti di CUP, uffici e singole sedi, consulta la pagina Per il Cittadino o la sezione specifica del servizio.',
      'Per le prenotazioni CUP il numero unico regionale indicato da ASL5 è 010 5383400, dal lunedì al venerdì dalle 8:00 alle 18:00.'
    ],
    links: [
      {label:'Per il Cittadino – contatti', url:'https://www.asl5.liguria.it/PerilCittadino.aspx'},
      {label:'Sito istituzionale ASL5', url:'https://www.asl5.liguria.it/'}
    ],
    source: 'ASL5 Spezzino · Per il Cittadino'
  }
];

const chatPanel = document.getElementById('chatPanel');
const questionInput = document.getElementById('questionInput');
const questionForm = document.getElementById('questionForm');
const sendButton = document.getElementById('sendButton');
const micButton = document.getElementById('micButton');
const copyLastButton = document.getElementById('copyLast');
const shareLastButton = document.getElementById('shareLast');
const toast = document.getElementById('toast');
const assistantStatus = document.getElementById('assistantStatus');
let lastAssistantMessageText = '';
const visibleConversation = [];
let toastTimer = null;
const AI_BASE = 'https://assistente-asl5-ai.lucameo3193.workers.dev';
const AI_ENDPOINT = AI_BASE + '/chat';
const STAFF_AI_ENDPOINT = AI_BASE + '/staff/chat';
const updateAppButton = document.getElementById('updateAppButton');
let lastSuccessfulRouteMode = null;
const conversationHistory = [];
let activeRequestController = null;

function normalize(value) {
  return String(value || '').toLocaleLowerCase('it-IT').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

const CHAT_LOCALITIES = [
  'la spezia', 'sarzana', 'san bartolomeo', 'luni', 'brugnato', 'levanto',
  'ceparana', 'bolano', 'padivarma', 'sesta godano', 'zignago',
  'rocchetta di vara', 'follo', 'arcola', 'lerici', 'ameglia',
  'castelnuovo magra', 'santo stefano di magra', 'vezzano ligure',
  'ricco del golfo', 'calice al cornoviglio', 'varese ligure', 'framura',
  'bonassola', 'deiva marina', 'carrodano', 'borghetto vara', 'pignone',
  'portovenere', 'ortonofo', 'ortonovo'
];

const CHAT_SUBJECTS = [
  'geriatria', 'diabetologia', 'diabetico', 'cardiologia',
  'gastroenterologia', 'nefrologia', 'neurologia', 'pneumologia',
  'urologia', 'uretrite', 'uretriti', 'urethritis', 'uritre', 'urtre',
  'ortopedia', 'oncologia', 'pediatria', 'radiologia',
  'dermatologia', 'psoriasi', 'sifilide', 'gonorrea', 'clamidia',
  'chlamydia', 'herpes genitale', 'condilomi', 'infezioni sessualmente trasmesse',
  'hiv', 'infezione da hiv', 'epatite', 'epatite b', 'epatite c',
  'ist', 'vitiligine', 'dermatite', 'eczema',
  'acne', 'melanoma', 'malattie infettive', 'ostetricia', 'ginecologia',
  'otorinolaringoiatria', 'rianimazione', 'casa della comunita',
  'casa di comunita', 'medico di medicina generale', 'medico di base',
  'ambulatorio di prossimita', 'cup', 'anagrafe', 'pua',
  'libera professione', 'intramoenia', 'alpi', 'visite a pagamento'
];

function findChatTerms(value, terms) {
  const padded = ' ' + normalize(value) + ' ';
  return terms.filter(term => padded.includes(' ' + normalize(term) + ' '));
}

function shouldStartNewTopic(question) {
  if (!conversationHistory.some(message => message.role === 'user')) return false;

  const current = String(question || '').trim();
  const normalized = normalize(current);
  const previousUserText = conversationHistory
    .filter(message => message.role === 'user')
    .map(message => message.content)
    .join(' ');
  const lastAssistant = [...conversationHistory].reverse()
    .find(message => message.role === 'assistant');
  const assistantAskedClarification = Boolean(lastAssistant && /\?\s*$/.test(lastAssistant.content.trim()));
  const explicitNewTopic = /^(?:a proposito|altra domanda|cambiando argomento|passiamo a|cambio argomento|ora parliamo di|nuovo argomento)\b/i.test(current);
  if (explicitNewTopic) return true;

  const currentLocations = findChatTerms(current, CHAT_LOCALITIES);
  const previousLocations = findChatTerms(previousUserText, CHAT_LOCALITIES);
  const currentSubjects = findChatTerms(current, CHAT_SUBJECTS);
  const previousSubjects = findChatTerms(previousUserText, CHAT_SUBJECTS);
  const words = normalized.split(/\s+/).filter(Boolean);
  const locationOnlyClarification = assistantAskedClarification &&
    currentLocations.length > 0 &&
    !currentSubjects.length &&
    words.length <= 3 &&
    !/\b(asl5|asl 5|distretto|sede|sportello|pua|anagrafe|cup)\b/.test(normalized);

  const locationChanged = currentLocations.length > 0 &&
    previousLocations.length > 0 &&
    !currentLocations.some(location => previousLocations.includes(location)) &&
    !locationOnlyClarification;
  const subjectChanged = currentSubjects.length > 0 &&
    previousSubjects.length > 0 &&
    !currentSubjects.some(subject => previousSubjects.includes(subject));
  const completeNewServiceQuestion = currentSubjects.length > 0 && !assistantAskedClarification;
  const explicitFacilityAtNewLocation = currentLocations.length > 0 &&
    /\b(asl5|asl 5|distretto|sede|sportello|pua|anagrafe|cup)\b/.test(normalized) &&
    !locationOnlyClarification;

  return locationChanged || subjectChanged ||
    (!assistantAskedClarification && (completeNewServiceQuestion || explicitFacilityAtNewLocation));
}

function isLiberaProfessioneCatalogSearch(question) {
  const query = normalize(question);
  return /\b(chi|quali|quale|quanti|quanto|professionist[ai]|specialist[ai]|medic[oi]|dottor[ei]|otorin[oi]|torin[oi]|otorinolaringoiatr[ei]|orl|prezz[oi]|tariff[ae]|cost[oi]|costa|prestazion[ei]|visite?|esam[ei]|esercita|esercitano|lavora|lavorano)\b/.test(query);
}

function findDedicatedServiceAnswer(question) {
  const query = normalize(question);
  const explicitALPI = ['libera professione', 'libero professionale', 'intramoenia', 'intra moenia', 'alpi']
    .some(term => query.includes(term));
  const paidPrestations = query.includes('a pagamento') &&
    ['visita', 'visite', 'esami', 'prestazioni'].some(term => query.includes(term));
  if (!explicitALPI && !paidPrestations) return null;

  // Le domande esplorative devono arrivare al Worker, dove viene consultato
  // il tariffario ufficiale con professionisti, prestazioni, prezzi e sedi.
  if (isLiberaProfessioneCatalogSearch(query)) return null;

  // La guida locale resta utile per le richieste generiche di contatto e accesso.
  return KNOWLEDGE_BASE.find(item => item.id === 'libera-professione') || null;
}

function findAnswer(question) {
  const query = normalize(question);
  const tokens = query.split(' ').filter(token => (token.length > 2 || ['rx', 'rm', 'tc'].includes(token)) && !['come', 'dove', 'quale', 'quali', 'posso', 'vorrei', 'della', 'delle', 'degli', 'sono', 'fare', 'per', 'una', 'uno', 'che', 'con', 'del', 'alla', 'alle', 'allo', 'nel', 'nella'].includes(token));
  let ranked = KNOWLEDGE_BASE.map(item => {
    let score = 0;
    const haystack = normalize([item.title, item.category, ...item.keywords].join(' '));
    for (const token of tokens) {
      if (haystack.includes(token)) score += item.keywords.some(keyword => normalize(keyword) === token) ? 3 : 1;
    }
    for (const phrase of item.keywords) {
      const p = normalize(phrase);
      if (p.length > 4 && query.includes(p)) score += 4;
    }
    return { item, score };
  }).sort((a, b) => b.score - a.score);

  // Se l'AI non risponde, non sostituire una ricerca nominativa/tariffaria
  // con la sola scheda generica che contiene telefono ed email.
  if (ranked[0]?.item?.id === 'libera-professione' && isLiberaProfessioneCatalogSearch(query)) {
    return null;
  }
  return ranked[0] && ranked[0].score >= 3 ? ranked[0].item : null;
}


function addMessageTime(target) {
  const stamp = document.createElement('span');
  stamp.className = 'message-stamp';
  stamp.textContent = new Intl.DateTimeFormat('it-IT', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date());
  target.appendChild(stamp);
}

function addTypingIndicator() {
  const wrapper = document.createElement('article');
  wrapper.className = 'message message-assistant typing-message';
  wrapper.setAttribute('aria-label', 'L’assistente sta preparando la risposta');
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble typing-bubble';
  const dots = document.createElement('span');
  dots.className = 'typing-dots';
  dots.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 3; i++) dots.appendChild(document.createElement('i'));
  bubble.appendChild(dots);
  const label = document.createElement('span');
  label.className = 'typing-label';
  label.textContent = 'Sto preparando la risposta';
  bubble.appendChild(label);
  wrapper.appendChild(bubble);
  chatPanel.appendChild(wrapper);
  scrollChat();
  return wrapper;
}

function addUserMessage(text) {
  const wrapper = document.createElement('article');
  wrapper.className = 'message message-user';
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.textContent = text;
  addMessageTime(bubble);
  wrapper.appendChild(bubble);
  chatPanel.appendChild(wrapper);
  visibleConversation.push({ role: 'user', content: String(text).trim() });
  scrollChat();
}

function addAssistantAnswer(answer, originalQuestion) {
  const wrapper = document.createElement('article');
  wrapper.className = 'message message-assistant';
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  const kicker = document.createElement('div');
  kicker.className = 'message-kicker';
  kicker.textContent = answer ? answer.category : 'RICERCA NON TROVATA';
  bubble.appendChild(kicker);

  const title = document.createElement('h2');
  title.textContent = answer ? answer.title : 'Non ho trovato una risposta verificata';
  bubble.appendChild(title);

  if (answer) {
    answer.paragraphs.forEach(paragraph => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      bubble.appendChild(p);
    });
    if (answer.bullets && answer.bullets.length) {
      const list = document.createElement('ul');
      list.className = 'answer-list';
      answer.bullets.forEach(line => { const li = document.createElement('li'); li.textContent = line; list.appendChild(li); });
      bubble.appendChild(list);
    }
  } else {
    const p = document.createElement('p');
    p.textContent = 'La guida locale non contiene ancora una risposta affidabile a questa domanda. Per non fornirti indicazioni inventate, ti rimando al portale ufficiale ASL5, dove puoi cercare il servizio o consultare la sezione Per il Cittadino.';
    bubble.appendChild(p);
    const p2 = document.createElement('p');
    p2.textContent = 'Puoi anche provare a riformulare la domanda indicando il servizio (ad esempio CUP, esenzione, ospedale, medico di famiglia o modulistica).';
    bubble.appendChild(p2);
  }

  const links = document.createElement('div');
  links.className = 'answer-links';
  const sources = answer ? answer.links : [
    {label:'Portale ufficiale ASL5', url:'https://www.asl5.liguria.it/'},
    {label:'Per il Cittadino', url:'https://www.asl5.liguria.it/PerilCittadino.aspx'}
  ];
  sources.forEach(source => {
    const a = document.createElement('a');
    a.href = source.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = source.label + ' ↗';
    links.appendChild(a);
  });
  bubble.appendChild(links);
  const meta = document.createElement('div');
  meta.className = 'answer-source';
  meta.textContent = answer ? 'Fonte: ' + answer.source + ' · Verifica la pagina per eventuali aggiornamenti.' : 'Fonti: portale istituzionale ASL5.';
  bubble.appendChild(meta);
  addMessageTime(bubble);
  wrapper.appendChild(bubble);
  chatPanel.appendChild(wrapper);

  lastAssistantMessageText = [answer ? answer.title : 'Risposta non trovata', ...(answer ? answer.paragraphs : ['Consulta il portale ufficiale ASL5.']), 'Fonti: ' + sources.map(s => s.url).join(' | ')].join('\n\n');
  visibleConversation.push({ role: 'assistant', content: lastAssistantMessageText });
  copyLastButton.disabled = false;
  shareLastButton.disabled = false;
  scrollChat();
}

function scrollChat() { chatPanel.scrollTop = chatPanel.scrollHeight; }

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2300);
}

function setActiveCategory(question) {
  const normalQuestion = normalize(question);
  document.querySelectorAll('.category-button').forEach(button => {
    const isActive = normalize(button.dataset.question) === normalQuestion;
    button.classList.toggle('active', isActive);
  });
}

function resetConversation(showNotice = false, abortPending = true) {
  if (abortPending && activeRequestController) {
    activeRequestController.abort();
    activeRequestController = null;
  }
  chatPanel.replaceChildren();
  const welcome = document.createElement('article');
  welcome.className = 'message message-assistant welcome-message';
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  const kicker = document.createElement('div');
  kicker.className = 'message-kicker';
  kicker.textContent = 'NUOVO ARGOMENTO';
  const title = document.createElement('h2');
  title.textContent = 'Da dove vuoi iniziare?';
  const p = document.createElement('p');
  p.textContent = 'Il contesto precedente è stato azzerato. Scrivi una nuova domanda o scegli una categoria.';
  bubble.append(kicker, title, p);
  welcome.appendChild(bubble);
  chatPanel.appendChild(welcome);

  questionInput.value = '';
  lastAssistantMessageText = '';
  conversationHistory.length = 0;
  visibleConversation.length = 0;
  lastSuccessfulRouteMode = null;
  copyLastButton.disabled = true;
  shareLastButton.disabled = true;
  assistantStatus.textContent = 'Nuovo argomento · contesto azzerato';
  setActiveCategory('');
  if (showNotice) showToast('Nuovo argomento: contesto precedente azzerato');
}


const QUESTION_STOPWORDS = new Set([
  'quali','quale','come','dove','quando','quanto','quanta','quanti','quante',
  'posso','puoi','potrei','vorrei','devo','fare','fanno','sono','essere','avere',
  'della','delle','dello','degli','dell','del','dallo','dalla','dai','dagli',
  'alla','alle','allo','agli','nel','nella','nelle','nello','negli','nei',
  'per','con','senza','che','chi','cosa','questo','questa','questi','quelle',
  'loro','mio','mia','miei','mie','una','uno','un','gli','tre','due','asl5',
  'servizi','servizio','informazioni','informazione','indicazioni','indicazione','ticket','visita','visite','appuntamento'
]);

function getRelevantSources(question, limit = 2) {
  const query = normalize(question);
  const tokens = query.split(' ').filter(token => (token.length >= 3 || ['rx', 'rm', 'tc'].includes(token)) && !QUESTION_STOPWORDS.has(token));
  if (!tokens.length) {
    if (query.includes('ticket')) {
      return KNOWLEDGE_BASE.filter(item => item.id === 'ticket' || item.id === 'esenzioni').slice(0, limit);
    }
    return [];
  }

  return KNOWLEDGE_BASE.map(item => {
    const titleTokens = normalize(item.title).split(' ');
    const categoryTokens = normalize(item.category).split(' ');
    const keywordTokens = (item.keywords || []).flatMap(keyword => normalize(keyword).split(' '));
    let score = 0;

    for (const token of tokens) {
      if (titleTokens.includes(token)) score += 5;
      if (categoryTokens.includes(token)) score += 4;
      if (keywordTokens.includes(token)) score += 4;
      if (token.length >= 6 && (titleTokens.some(value => value.startsWith(token)) ||
          keywordTokens.some(value => value.startsWith(token)))) score += 1;
    }

    for (const phrase of item.keywords || []) {
      const normalizedPhrase = normalize(phrase);
      if (normalizedPhrase.length >= 5 && !QUESTION_STOPWORDS.has(normalizedPhrase) && query.includes(normalizedPhrase)) score += 5;
    }
    return { item, score };
  })
    .filter(entry => entry.score >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(entry => entry.item);
}

function getSourcePayload(question) {
  return getRelevantSources(question, 6).map(item => ({
    title: item.title,
    category: item.category,
    text: [...(item.paragraphs || []), ...(item.bullets || [])].join('\n'),
    links: item.links || []
  }));
}

function getConversationSourceQuestion(currentQuestion) {
  const previousMessages = conversationHistory.slice(0, -1);
  const lastAssistantMessage = [...previousMessages].reverse().find(message => message.role === 'assistant');
  const explicitNewTopic = /^(?:a proposito|altra domanda|cambiando argomento|passiamo a|cambio argomento|ora parliamo di)\b/i.test(String(currentQuestion || '').trim());
  const assistantAskedAQuestion = lastAssistantMessage && /\?\s*$/.test(lastAssistantMessage.content.trim());

  // Se l'assistente ha appena posto una domanda, una risposta breve va collegata a quel passaggio.
  if (assistantAskedAQuestion && !explicitNewTopic) {
    return [...previousMessages.slice(-4).map(message => message.content), currentQuestion]
      .join(' ')
      .slice(-2200);
  }
  return String(currentQuestion || '');
}

function appendInlineMarkdown(target, rawText) {
  const text = String(rawText || '').replace(/\\([\\*_{}\[\]()#+.!>~-])/g, '$1');
  const pattern = /(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|(?:\+39[\s./-]?)?0\d{1,3}(?:[\s./-]?\d){4,7}|\*\*[^*]+\*\*|\*[^*\n]+\*|https?:\/\/[^\s<]+)/g;
  let cursor = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > cursor) {
      target.appendChild(document.createTextNode(text.slice(cursor, match.index)));
    }
    const token = match[0];
    const markdownLink = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (markdownLink) {
      try {
        const url = new URL(markdownLink[2]);
        if (url.protocol === 'https:' && ['www.asl5.liguria.it', 'asl5.liguria.it'].includes(url.hostname)) {
          const anchor = document.createElement('a');
          anchor.href = url.href;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.textContent = markdownLink[1];
          target.appendChild(anchor);
        } else {
          target.appendChild(document.createTextNode(markdownLink[1]));
        }
      } catch {
        target.appendChild(document.createTextNode(markdownLink[1]));
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      const strong = document.createElement('strong');
      strong.textContent = token.slice(2, -2);
      target.appendChild(strong);
    } else if (token.startsWith('*') && token.endsWith('*')) {
      const emphasis = document.createElement('em');
      emphasis.textContent = token.slice(1, -1);
      target.appendChild(emphasis);
    } else if (/^(?:\+39[\s./-]?)?0\d{1,3}(?:[\s./-]?\d){4,7}$/.test(token)) {
      const anchor = document.createElement('a');
      anchor.href = 'tel:' + token.replace(/\D/g, '');
      anchor.textContent = token;
      target.appendChild(anchor);
    } else {
      try {
        const url = new URL(token.replace(/[.,;:!?]+$/, ''));
        if (url.protocol === 'https:' && ['www.asl5.liguria.it', 'asl5.liguria.it'].includes(url.hostname)) {
          const anchor = document.createElement('a');
          anchor.href = url.href;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.textContent = token;
          target.appendChild(anchor);
        } else {
          target.appendChild(document.createTextNode(token));
        }
      } catch {
        target.appendChild(document.createTextNode(token));
      }
    }
    cursor = pattern.lastIndex;
  }

  if (cursor < text.length) target.appendChild(document.createTextNode(text.slice(cursor)));
}

function renderAnswerText(container, answerText) {
  const normalized = String(answerText || '')
    .replace(/\r/g, '')
    .replace(/\\([\\*_{}\[\]()#+.!>~-])/g, '$1')
    .trim();

  const blocks = normalized.split(/\n\s*\n/).filter(Boolean);
  blocks.forEach(block => {
    const lines = block.split('\n').map(line => line.trim()).filter(Boolean);
    if (!lines.length) return;

    if (lines.every(line => /^[-*•]\s+/.test(line))) {
      const list = document.createElement('ul');
      list.className = 'answer-list';
      lines.forEach(line => {
        const li = document.createElement('li');
        appendInlineMarkdown(li, line.replace(/^[-*•]\s+/, ''));
        list.appendChild(li);
      });
      container.appendChild(list);
      return;
    }

    const heading = lines[0].match(/^#{1,3}\s+(.+)$/);
    if (heading) {
      const title = document.createElement('h3');
      appendInlineMarkdown(title, heading[1]);
      container.appendChild(title);
      lines.slice(1).forEach(line => {
        const p = document.createElement('p');
        appendInlineMarkdown(p, line);
        container.appendChild(p);
      });
      return;
    }

    const paragraph = document.createElement('p');
    lines.forEach((line, index) => {
      if (index) paragraph.appendChild(document.createElement('br'));
      appendInlineMarkdown(paragraph, line);
    });
    container.appendChild(paragraph);
  });
}

function addAssistantAIAnswer(answerText, question, webSources = []) {
  const wrapper = document.createElement('article');
  wrapper.className = 'message message-assistant';
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';

  const kicker = document.createElement('div');
  kicker.className = 'message-kicker';
  kicker.textContent = 'ASSISTENTE ASL5 AI';
  bubble.appendChild(kicker);

  const title = document.createElement('h2');
  title.textContent = 'Ecco cosa ho trovato';
  bubble.appendChild(title);

  renderAnswerText(bubble, answerText);

  const safeWebSources = Array.isArray(webSources) ? webSources.filter(source => {
    if (!source || typeof source.url !== 'string') return false;
    try {
      return new URL(source.url).protocol === 'https:';
    } catch {
      return false;
    }
  }) : [];

  const localLinks = [];
  if (!safeWebSources.length) {
    const related = getRelevantSources(question, 2);
    const seen = new Set();
    related.forEach(item => (item.links || []).forEach(link => {
      if (!seen.has(link.url)) {
        seen.add(link.url);
        localLinks.push(link);
      }
    }));
  }

  const officialWebSources = safeWebSources.filter(source => source.type === 'Fonte istituzionale');
  const externalWebSources = safeWebSources.filter(source => source.type !== 'Fonte istituzionale');

  if (safeWebSources.length) {
    const appendSourceGroup = (headingText, groupSources) => {
      if (!groupSources.length) return;
      const sourceHeading = document.createElement('div');
      sourceHeading.className = 'message-kicker';
      sourceHeading.textContent = headingText;
      bubble.appendChild(sourceHeading);

      const links = document.createElement('div');
      links.className = 'answer-links';
      groupSources.forEach(source => {
        const a = document.createElement('a');
        a.href = source.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        const sourceNumber = safeWebSources.indexOf(source) + 1;
        const publisher = source.publisher ? ' — ' + source.publisher : '';
        const date = source.publishedDate ? ' · ' + source.publishedDate : '';
        const typeLabel = source.type === 'Fonte istituzionale'
          ? 'ASL5'
          : (source.type || 'Fonte esterna');
        a.textContent = '[' + sourceNumber + '] ' + typeLabel + ' · ' +
          (source.title || source.domain || 'Apri fonte') + publisher + date + ' ↗';
        links.appendChild(a);
      });
      bubble.appendChild(links);
    };

    appendSourceGroup('FONTI ISTITUZIONALI ASL5', officialWebSources);
    appendSourceGroup('NOTIZIE E FONTI ESTERNE', externalWebSources);
  } else if (localLinks.length) {
    const sourceHeading = document.createElement('div');
    sourceHeading.className = 'message-kicker';
    sourceHeading.textContent = 'FONTI ISTITUZIONALI ASL5';
    bubble.appendChild(sourceHeading);
    const links = document.createElement('div');
    links.className = 'answer-links';
    localLinks.forEach(source => {
      const a = document.createElement('a');
      a.href = source.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = source.label + ' ↗';
      links.appendChild(a);
    });
    bubble.appendChild(links);
  } else {
    const fallback = document.createElement('a');
    fallback.href = 'https://www.asl5.liguria.it/PerilCittadino.aspx';
    fallback.target = '_blank';
    fallback.rel = 'noopener noreferrer';
    fallback.textContent = 'Portale ASL5 – Per il Cittadino ↗';
    bubble.appendChild(fallback);
  }

  const meta = document.createElement('div');
  meta.className = 'answer-source';
  const hasInstitutionalSources = officialWebSources.length > 0;
  const hasNewsSources = externalWebSources.length > 0;
  meta.textContent = hasInstitutionalSources
    ? (hasNewsSources
      ? 'Risposta basata sulle informazioni ASL5 e su notizie/fonti esterne. Per orari, sedi e procedure prevalgono le pagine istituzionali.'
      : 'Risposta basata sulla guida locale e sulle pagine istituzionali ASL5 consultate.')
    : (hasNewsSources
      ? 'Risposta generata con AI usando fonti esterne e la guida ASL5 disponibile. Le notizie possono essere parziali: verifica sempre il contenuto originale.'
      : 'Risposta generata con AI usando la guida informativa locale e le fonti istituzionali disponibili. I feed esterni potrebbero non aver restituito notizie pertinenti.');
  bubble.appendChild(meta);

  addMessageTime(bubble);
  wrapper.appendChild(bubble);
  chatPanel.appendChild(wrapper);

  const displayedSources = safeWebSources.length
    ? safeWebSources.map(source => (source.publisher || '') + ' ' + source.title + ' ' + source.url).join(' | ')
    : localLinks.map(source => source.url).join(' | ');
  lastAssistantMessageText = String(answerText || '').replace(/\\([\\*_{}\[\]()#+.!>~-])/g, '$1') +
    (displayedSources ? '\n\nFonti: ' + displayedSources : '');
  visibleConversation.push({ role: 'assistant', content: lastAssistantMessageText });
  copyLastButton.disabled = false;
  shareLastButton.disabled = false;
  scrollChat();
  conversationHistory.push({ role: 'assistant', content: String(answerText || '').slice(0, 1800) });
}

async function sendQuestion(question) {
  const text = String(question || '').trim();
  if (!text || sendButton.disabled) return;

  if (shouldStartNewTopic(text)) {
    resetConversation(false);
    showToast('Nuovo argomento rilevato: contesto precedente azzerato');
  }

  addUserMessage(text);
  questionInput.value = '';
  conversationHistory.push({ role: 'user', content: text });

  const dedicatedServiceAnswer = findDedicatedServiceAnswer(text);
  if (dedicatedServiceAnswer) {
    assistantStatus.textContent = 'Fonte istituzionale ASL5 · Libera professione';
    addAssistantAnswer(dedicatedServiceAnswer, text);
    conversationHistory.push({ role: 'assistant', content: lastAssistantMessageText.slice(0, 1800) });
    questionInput.focus();
    return;
  }

  let sourceQuestion = getConversationSourceQuestion(text);
  assistantStatus.textContent = 'Sto cercando nelle informazioni disponibili…';
  sendButton.disabled = true;
  micButton.disabled = true;
  let typingIndicator = addTypingIndicator();
  const requestController = typeof AbortController !== 'undefined' ? new AbortController() : null;
  activeRequestController = requestController;

  try {
    let response;
    let data;
    let staffMode = false;
    let requestBody = JSON.stringify({
      messages: conversationHistory.slice(-12),
      sources: getSourcePayload(sourceQuestion)
    });

    // Prova sempre il percorso interno, così la PWA riconosce anche quando torna sulla rete aziendale.
    // Fuori dalla allowlist IP il Worker rifiuta /staff/chat e la richiesta pubblica non legge il KV.
    try {
      const internalResponse = await fetch(STAFF_AI_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: requestBody,
        signal: requestController ? requestController.signal : undefined
      });
      if (!internalResponse.ok) throw new Error('Rete interna non autorizzata');
      const internalData = await internalResponse.json();
      if (!internalData || !internalData.staffMode || typeof internalData.answer !== 'string') {
        throw new Error('Percorso interno non disponibile');
      }
      response = internalResponse;
      data = internalData;
      staffMode = true;
    } catch (error) {
      if (error && error.name === 'AbortError') throw error;
      staffMode = false;
    }

    if (!staffMode) {
      // Non trasferire al modello pubblico messaggi o risposte che possono contenere
      // numeri/nominativi restituiti dalla rubrica durante una precedente sessione interna.
      if (lastSuccessfulRouteMode === 'internal') {
        resetConversation(false, false);
        addUserMessage(text);
        conversationHistory.push({ role: 'user', content: text });
        sourceQuestion = text;
        typingIndicator = addTypingIndicator();
        showToast('Fuori dalla rete aziendale: nuova conversazione pubblica separata');
      }
      requestBody = JSON.stringify({
        messages: conversationHistory.slice(-12),
        sources: getSourcePayload(sourceQuestion)
      });
      response = await fetch(AI_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: requestBody,
        signal: requestController ? requestController.signal : undefined
      });
      try { data = await response.json(); }
      catch { throw new Error('Il servizio ha restituito una risposta non leggibile.'); }
    }

    if (!response.ok) {
      throw new Error(data && data.error ? data.error : 'Il servizio AI non è momentaneamente disponibile.');
    }
    if (!data || typeof data.answer !== 'string' || !data.answer.trim()) {
      throw new Error('Non ho ricevuto una risposta valida. Riprova.');
    }

    lastSuccessfulRouteMode = staffMode ? 'internal' : 'public';
    assistantStatus.textContent = staffMode
      ? (data.directoryAvailable ? 'Rete interna · rubrica consultata' : 'Rete interna · rubrica non ancora caricata')
      : (data.institutionalSourcesAvailable ? 'Risposta generata · pagine ASL5 consultate' : (data.externalSourcesAvailable ? 'Risposta generata · feed RSS consultati' : 'Risposta generata · guida ASL5'));
    addAssistantAIAnswer(data.answer.trim(), sourceQuestion, data.sources || []);
  } catch (error) {
    if (error && error.name === 'AbortError') return;
    console.error('Assistente ASL5 AI:', error);
    const localAnswer = findAnswer(sourceQuestion);
    if (localAnswer) {
      const fallbackText = 'Il servizio AI non è momentaneamente raggiungibile. Intanto, ecco le informazioni disponibili nella guida locale.\n\n' +
        localAnswer.title + '\n\n' + localAnswer.paragraphs.join('\n\n');
      assistantStatus.textContent = 'Modalità guida locale · AI non raggiungibile';
      addAssistantAIAnswer(fallbackText, sourceQuestion);
    } else {
      assistantStatus.textContent = 'Servizio AI non disponibile';
      addAssistantAIAnswer(error.message || 'Non riesco a raggiungere il servizio AI. Riprova tra poco oppure consulta il portale ufficiale ASL5.', text);
    }
  } finally {
    typingIndicator.remove();
    if (activeRequestController === requestController) activeRequestController = null;
    sendButton.disabled = false;
    micButton.disabled = !SpeechRecognition;
    questionInput.focus();
  }
}

questionForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (voiceListening || voiceRecognition || voiceRestartTimer) {
    await stopVoiceDictation();
  }
  sendQuestion(questionInput.value);
});

document.querySelectorAll('[data-question]').forEach(button => {
  button.addEventListener('click', () => {
    const question = button.dataset.question || button.textContent.trim();
    if (conversationHistory.length) resetConversation(false);
    setActiveCategory(question);
    sendQuestion(question);
  });
});

document.getElementById('clearChat').addEventListener('click', () => resetConversation(true));

function buildConversationTranscript() {
  const messages = visibleConversation.filter(message =>
    message && (message.role === 'user' || message.role === 'assistant') &&
    typeof message.content === 'string' && message.content.trim()
  );
  if (!messages.length) return '';

  const transcript = messages.map(message => {
    const speaker = message.role === 'user' ? 'TU' : 'ASSISTENTE ASL5';
    return speaker + ':\n' + message.content.trim();
  }).join('\n\n────────────────────────\n\n');

  return 'ASSISTENTE ASL5\nTrascrizione completa della conversazione\n\n' + transcript;
}

copyLastButton.addEventListener('click', async () => {
  const transcript = buildConversationTranscript();
  if (!transcript) return;
  try {
    await navigator.clipboard.writeText(transcript);
    showToast('Conversazione copiata');
  } catch {
    showToast('Copia non disponibile in questo browser');
  }
});

shareLastButton.addEventListener('click', async () => {
  const transcript = buildConversationTranscript();
  if (!transcript) return;
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Conversazione - Assistente ASL5', text: transcript });
    } catch (error) {
      if (error && error.name !== 'AbortError') showToast('Condivisione non riuscita');
    }
  } else {
    try {
      await navigator.clipboard.writeText(transcript);
      showToast('Conversazione copiata: puoi incollarla dove preferisci');
    } catch {
      showToast('Condivisione non disponibile in questo browser');
    }
  }
});

// Dettatura progressiva in italiano tramite il riconoscimento vocale del browser.
const SpeechRecognition = window.isSecureContext
  ? (window.SpeechRecognition || window.webkitSpeechRecognition)
  : null;
const voiceStatus = document.getElementById('voiceStatus');
let voiceRecognition = null;
let voiceListening = false;
let voiceBaseText = '';
let voiceCompletedText = '';
let voiceSessionFinalText = '';
let voiceSessionInterimText = '';
let voiceRestartTimer = null;
let voiceErrorMessage = '';
const voiceStopWaiters = [];

function joinVoiceText(first, second) {
  return [String(first || '').trim(), String(second || '').trim()].filter(Boolean).join(' ');
}

function renderVoiceInput() {
  const sessionText = joinVoiceText(voiceSessionFinalText, voiceSessionInterimText);
  const spokenText = joinVoiceText(voiceCompletedText, sessionText);
  const completeText = joinVoiceText(voiceBaseText, spokenText);
  const maxLength = Number(questionInput.maxLength) || 1500;
  questionInput.value = completeText.slice(0, maxLength);
  if (document.activeElement === questionInput) {
    try {
      questionInput.setSelectionRange(questionInput.value.length, questionInput.value.length);
    } catch {}
  }
}

function updateVoiceButton(isListening) {
  micButton.classList.toggle('is-listening', isListening);
  micButton.setAttribute('aria-pressed', String(isListening));
  micButton.setAttribute('aria-label', isListening ? 'Interrompi dettatura vocale' : 'Avvia dettatura vocale');
  micButton.title = isListening ? 'Interrompi dettatura vocale' : 'Avvia dettatura vocale';
  micButton.disabled = !SpeechRecognition || sendButton.disabled;
}

function updateVoiceStatus(message, isListening = false) {
  voiceStatus.textContent = message || '';
  voiceStatus.hidden = !message;
  voiceStatus.classList.toggle('is-listening', Boolean(message) && isListening);
}

function resolveVoiceStopWaiters() {
  while (voiceStopWaiters.length) {
    const resolve = voiceStopWaiters.shift();
    resolve();
  }
}

function completeVoiceDictation() {
  updateVoiceButton(false);
  const hasText = Boolean(joinVoiceText(voiceBaseText, voiceCompletedText));
  const message = voiceErrorMessage || (hasText
    ? 'Dettatura completata. Rivedi il testo e premi Invia quando è pronto.'
    : 'Dettatura terminata. Non ho riconosciuto parole.');
  updateVoiceStatus(message, false);
  voiceErrorMessage = '';
  resolveVoiceStopWaiters();
}

function startVoiceRecognitionSession() {
  if (!voiceListening || !SpeechRecognition) return;

  try {
    const recognition = new SpeechRecognition();
    voiceRecognition = recognition;
    voiceSessionFinalText = '';
    voiceSessionInterimText = '';
    recognition.lang = 'it-IT';
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      if (voiceRecognition === recognition && voiceListening) {
        updateVoiceStatus('Sto ascoltando. Il browser potrebbe elaborare l’audio online. Tocca il microfono per fermare.', true);
      }
    };

    recognition.onresult = event => {
      if (voiceRecognition !== recognition) return;
      const finalParts = [];
      const interimParts = [];
      for (let i = 0; i < event.results.length; i += 1) {
        const phrase = event.results[i] && event.results[i][0]
          ? event.results[i][0].transcript
          : '';
        if (!phrase) continue;
        (event.results[i].isFinal ? finalParts : interimParts).push(phrase);
      }
      voiceSessionFinalText = finalParts.join(' ').trim();
      voiceSessionInterimText = interimParts.join(' ').trim();
      renderVoiceInput();
    };

    recognition.onerror = event => {
      const error = event && event.error ? event.error : '';
      const messages = {
        'not-allowed': 'Accesso al microfono negato: autorizzalo nelle impostazioni del browser.',
        'service-not-allowed': 'Il browser ha bloccato il servizio di riconoscimento vocale.',
        'audio-capture': 'Non riesco ad accedere al microfono del dispositivo.',
        'network': 'Connessione non disponibile per il riconoscimento vocale.'
      };
      if (messages[error]) {
        voiceListening = false;
        voiceErrorMessage = messages[error];
        showToast(voiceErrorMessage);
      } else if (error === 'no-speech') {
        updateVoiceStatus('Non ho rilevato voce: continuo ad ascoltare. Tocca il microfono per fermare.', true);
      } else if (error && error !== 'aborted') {
        voiceListening = false;
        voiceErrorMessage = 'Dettatura interrotta dal browser. Puoi riprovare o scrivere la domanda.';
        showToast(voiceErrorMessage);
      }
    };

    recognition.onend = () => {
      if (voiceRecognition !== recognition) return;
      voiceRecognition = null;
      voiceCompletedText = joinVoiceText(
        voiceCompletedText,
        joinVoiceText(voiceSessionFinalText, voiceSessionInterimText)
      );
      voiceSessionFinalText = '';
      voiceSessionInterimText = '';
      renderVoiceInput();

      if (voiceListening) {
        updateVoiceStatus('Ricollegamento al riconoscimento vocale…', true);
        voiceRestartTimer = window.setTimeout(() => {
          voiceRestartTimer = null;
          if (voiceListening) startVoiceRecognitionSession();
        }, 300);
      } else {
        completeVoiceDictation();
      }
    };

    recognition.start();
  } catch {
    voiceRecognition = null;
    voiceListening = false;
    const errorMessage = 'Non riesco ad avviare il microfono. Controlla i permessi del browser.';
    voiceErrorMessage = errorMessage;
    completeVoiceDictation();
    showToast(errorMessage);
  }
}

function startVoiceDictation() {
  if (!SpeechRecognition) return;
  voiceBaseText = questionInput.value.trim();
  voiceCompletedText = '';
  voiceSessionFinalText = '';
  voiceSessionInterimText = '';
  voiceErrorMessage = '';
  voiceListening = true;
  updateVoiceButton(true);
  updateVoiceStatus('Avvio del microfono…', true);
  questionInput.focus();
  startVoiceRecognitionSession();
}

function stopVoiceDictation() {
  if (!voiceListening && !voiceRecognition && !voiceRestartTimer) return Promise.resolve();

  voiceListening = false;
  if (voiceRestartTimer) {
    window.clearTimeout(voiceRestartTimer);
    voiceRestartTimer = null;
  }

  if (!voiceRecognition) {
    completeVoiceDictation();
    return Promise.resolve();
  }

  return new Promise(resolve => {
    voiceStopWaiters.push(resolve);
    try {
      voiceRecognition.stop();
    } catch {
      voiceRecognition = null;
      completeVoiceDictation();
    }
  });
}

if (SpeechRecognition) {
  micButton.addEventListener('click', () => {
    if (voiceListening) {
      stopVoiceDictation().then(() => showToast('Dettatura interrotta. Puoi controllare il testo.'));
    } else {
      startVoiceDictation();
    }
  });
} else {
  micButton.disabled = true;
  micButton.title = 'Dettatura vocale non supportata in questo browser o contesto';
  micButton.setAttribute('aria-label', 'Dettatura vocale non supportata');
}

// Stato di connessione: la guida locale continua a funzionare anche offline.
function updateConnectionStatus() {
  assistantStatus.textContent = navigator.onLine ? 'Pronto ad aiutarti' : 'Offline · alcune funzioni non disponibili';
}
window.addEventListener('online', updateConnectionStatus);
window.addEventListener('offline', updateConnectionStatus);
updateConnectionStatus();

// Installazione PWA (Chrome/Edge/Android compatibili).
let deferredInstallPrompt = null;
const installButton = document.getElementById('installButton');
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault(); deferredInstallPrompt = event; installButton.hidden = false;
});
installButton.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null; installButton.hidden = true;
});
window.addEventListener('appinstalled', () => { installButton.hidden = true; showToast('Assistente ASL5 installato'); });

// La chat seleziona automaticamente il percorso interno quando la rete è autorizzata.
// Aggiornamento manuale PWA: chiede al browser di verificare sw.js.
// Il nuovo service worker esegue skipWaiting e controllerchange provoca il reload.
let appServiceWorkerRegistration = null;
let appUpdateInProgress = false;
let appControllerChangedSinceLoad = false;

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    appControllerChangedSinceLoad = true;
    if (appUpdateInProgress) location.reload();
  });
  window.addEventListener('load', async () => {
    try {
      appServiceWorkerRegistration = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
    } catch {
      assistantStatus.textContent = 'Guida locale disponibile · cache offline non attiva';
    }
  });
}

updateAppButton.addEventListener('click', async () => {
  if (appUpdateInProgress) return;
  if (!navigator.onLine) {
    showToast('Collegati a Internet per controllare gli aggiornamenti');
    return;
  }
  if (!('serviceWorker' in navigator)) {
    showToast('Aggiorno la pagina…');
    location.reload();
    return;
  }

  if (appControllerChangedSinceLoad) {
    showToast('Aggiornamento già scaricato · ricarico l’app');
    location.reload();
    return;
  }

  appUpdateInProgress = true;
  updateAppButton.disabled = true;
  updateAppButton.innerHTML = '<span aria-hidden="true">↻</span> Controllo…';
  let controllerChanged = false;
  const onControllerChange = () => { controllerChanged = true; };
  navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);

  try {
    appServiceWorkerRegistration = appServiceWorkerRegistration ||
      await navigator.serviceWorker.getRegistration() ||
      await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
    await appServiceWorkerRegistration.update();

    if (appServiceWorkerRegistration.waiting) {
      appServiceWorkerRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
    }

    const installingWorker = appServiceWorkerRegistration.installing;
    if (installingWorker) {
      await new Promise(resolve => {
        let finished = false;
        const finish = () => {
          if (finished) return;
          finished = true;
          installingWorker.removeEventListener('statechange', onStateChange);
          resolve();
        };
        const onStateChange = () => {
          if (installingWorker.state === 'installed' || installingWorker.state === 'redundant') finish();
        };
        installingWorker.addEventListener('statechange', onStateChange);
        if (installingWorker.state === 'installed' || installingWorker.state === 'redundant') finish();
        setTimeout(finish, 12000);
      });
    }

    if (appServiceWorkerRegistration.waiting) {
      appServiceWorkerRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
    await new Promise(resolve => setTimeout(resolve, 1200));

    if (controllerChanged) {
      showToast('Aggiornamento installato · riavvio app');
      location.reload();
      return;
    }
    showToast('L’app è già aggiornata');
    assistantStatus.textContent = 'App aggiornata';
  } catch (error) {
    console.error('Aggiornamento Assistente ASL5:', error);
    showToast('Non è stato possibile controllare gli aggiornamenti');
  } finally {
    navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
    appUpdateInProgress = false;
    updateAppButton.disabled = false;
    updateAppButton.innerHTML = '<span aria-hidden="true">↻</span> Aggiorna';
  }
});

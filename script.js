'use strict';

// La schermata iniziale si chiude da sola; il pulsante permette di entrare subito.
const bootOpenButton = document.getElementById('bootOpenButton');
if (bootOpenButton) {
  bootOpenButton.addEventListener('click', () => document.body.classList.add('boot-dismissed'));
}


/*
 * Assistente ASL5 2.5.0
 * La guida locale alimenta la chat Cloudflare AI con schede e collegamenti verificati.
 * Aggiornare le informazioni solo dopo verifica sulle pagine istituzionali.
 */
const KNOWLEDGE_BASE = [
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
let toastTimer = null;
const AI_ENDPOINT = 'https://assistente-asl5-ai.lucameo3193.workers.dev/chat';
const conversationHistory = [];

function normalize(value) {
  return String(value || '').toLocaleLowerCase('it-IT').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function findAnswer(question) {
  const query = normalize(question);
  const tokens = query.split(' ').filter(token => token.length > 2 && !['come', 'dove', 'quale', 'quali', 'posso', 'vorrei', 'della', 'delle', 'degli', 'sono', 'fare', 'per', 'una', 'uno', 'che', 'con', 'del', 'alla', 'alle', 'allo', 'nel', 'nella'].includes(token));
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
  return ranked[0] && ranked[0].score >= 3 ? ranked[0].item : null;
}

function addUserMessage(text) {
  const wrapper = document.createElement('article');
  wrapper.className = 'message message-user';
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.textContent = text;
  wrapper.appendChild(bubble);
  chatPanel.appendChild(wrapper);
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
  wrapper.appendChild(bubble);
  chatPanel.appendChild(wrapper);

  lastAssistantMessageText = [answer ? answer.title : 'Risposta non trovata', ...(answer ? answer.paragraphs : ['Consulta il portale ufficiale ASL5.']), 'Fonti: ' + sources.map(s => s.url).join(' | ')].join('\n\n');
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
  const tokens = query.split(' ').filter(token => token.length >= 3 && !QUESTION_STOPWORDS.has(token));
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
  return getRelevantSources(question, 4).map(item => ({
    title: item.title,
    category: item.category,
    text: [...(item.paragraphs || []), ...(item.bullets || [])].join('\n'),
    links: item.links || []
  }));
}

function appendInlineMarkdown(target, rawText) {
  const text = String(rawText || '').replace(/\\([\\*_{}\[\]()#+.!>~-])/g, '$1');
  const pattern = /(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|\*\*[^*]+\*\*|\*[^*\n]+\*|https?:\/\/[^\s<]+)/g;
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
  }).slice(0, 7) : [];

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

  if (safeWebSources.length || localLinks.length) {
    const sourceHeading = document.createElement('div');
    sourceHeading.className = 'message-kicker';
    sourceHeading.textContent = safeWebSources.length ? 'FONTI ONLINE CONSULTATE' : 'FONTI ISTITUZIONALI';
    bubble.appendChild(sourceHeading);

    const links = document.createElement('div');
    links.className = 'answer-links';

    if (safeWebSources.length) {
      safeWebSources.forEach((source, index) => {
        const a = document.createElement('a');
        a.href = source.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        const sourceType = source.type ? source.type + ' · ' : '';
        const publisher = source.publisher ? ' — ' + source.publisher : '';
        const date = source.publishedDate ? ' · ' + source.publishedDate : '';
        a.textContent = '[' + (index + 1) + '] ' + sourceType + (source.title || source.domain || 'Apri fonte') + publisher + date + ' ↗';
        links.appendChild(a);
      });
    } else {
      localLinks.forEach(source => {
        const a = document.createElement('a');
        a.href = source.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = source.label + ' ↗';
        links.appendChild(a);
      });
    }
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
  meta.textContent = safeWebSources.length
    ? 'Risposta generata con AI usando la guida ASL5 e feed RSS pubblici. I risultati esterni possono essere parziali; le fonti istituzionali prevalgono per procedure e indicazioni operative.'
    : 'Risposta generata con AI usando la guida informativa locale e le fonti istituzionali disponibili. I feed esterni potrebbero non aver restituito notizie pertinenti.';
  bubble.appendChild(meta);

  wrapper.appendChild(bubble);
  chatPanel.appendChild(wrapper);

  const displayedSources = safeWebSources.length
    ? safeWebSources.map(source => (source.publisher || '') + ' ' + source.title + ' ' + source.url).join(' | ')
    : localLinks.map(source => source.url).join(' | ');
  lastAssistantMessageText = String(answerText || '').replace(/\\([\\*_{}\[\]()#+.!>~-])/g, '$1') +
    (displayedSources ? '\n\nFonti: ' + displayedSources : '');
  copyLastButton.disabled = false;
  shareLastButton.disabled = false;
  scrollChat();
  conversationHistory.push({ role: 'assistant', content: String(answerText || '').slice(0, 1800) });
}

async function sendQuestion(question) {
  const text = String(question || '').trim();
  if (!text || sendButton.disabled) return;

  addUserMessage(text);
  questionInput.value = '';
  conversationHistory.push({ role: 'user', content: text });
  assistantStatus.textContent = 'Sto consultando la guida ASL5 e le fonti pubbliche…';
  sendButton.disabled = true;
  micButton.disabled = true;

  try {
    const response = await fetch(AI_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: conversationHistory.slice(-10),
        sources: getSourcePayload(text)
      })
    });

    let data;
    try { data = await response.json(); }
    catch { throw new Error('Il servizio ha restituito una risposta non leggibile.'); }

    if (!response.ok) {
      throw new Error(data && data.error ? data.error : 'Il servizio AI non è momentaneamente disponibile.');
    }
    if (!data || typeof data.answer !== 'string' || !data.answer.trim()) {
      throw new Error('Non ho ricevuto una risposta valida. Riprova.');
    }

    assistantStatus.textContent = data.externalSourcesAvailable ? 'Risposta generata · feed RSS consultati' : 'Risposta generata · guida ASL5';
    addAssistantAIAnswer(data.answer.trim(), text, data.sources || []);
  } catch (error) {
    console.error('Assistente ASL5 AI:', error);
    const localAnswer = findAnswer(text);
    if (localAnswer) {
      const fallbackText = 'Il servizio AI non è momentaneamente raggiungibile. Intanto, ecco le informazioni disponibili nella guida locale.\n\n' +
        localAnswer.title + '\n\n' + localAnswer.paragraphs.join('\n\n');
      assistantStatus.textContent = 'Modalità guida locale · AI non raggiungibile';
      addAssistantAIAnswer(fallbackText, text);
    } else {
      assistantStatus.textContent = 'Servizio AI non disponibile';
      addAssistantAIAnswer(error.message || 'Non riesco a raggiungere il servizio AI. Riprova tra poco oppure consulta il portale ufficiale ASL5.', text);
    }
  } finally {
    sendButton.disabled = false;
    micButton.disabled = !SpeechRecognition;
    questionInput.focus();
  }
}

questionForm.addEventListener('submit', event => {
  event.preventDefault();
  sendQuestion(questionInput.value);
});

document.querySelectorAll('[data-question]').forEach(button => {
  button.addEventListener('click', () => {
    const question = button.dataset.question || button.textContent.trim();
    setActiveCategory(question);
    sendQuestion(question);
  });
});

document.getElementById('clearChat').addEventListener('click', () => {
  chatPanel.replaceChildren();
  const welcome = document.createElement('article');
  welcome.className = 'message message-assistant welcome-message';
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  const kicker = document.createElement('div'); kicker.className = 'message-kicker'; kicker.textContent = 'NUOVA CONVERSAZIONE';
  const title = document.createElement('h2'); title.textContent = 'Da dove vuoi iniziare?';
  const p = document.createElement('p'); p.textContent = 'Scrivi la tua domanda o scegli una categoria. Non inserire dati sanitari o personali.';
  bubble.append(kicker, title, p); welcome.appendChild(bubble); chatPanel.appendChild(welcome);
  lastAssistantMessageText = '';
  conversationHistory.length = 0;
  copyLastButton.disabled = true; shareLastButton.disabled = true;
  assistantStatus.textContent = 'Ricerca nella guida locale';
});

copyLastButton.addEventListener('click', async () => {
  if (!lastAssistantMessageText) return;
  try { await navigator.clipboard.writeText(lastAssistantMessageText); showToast('Risposta copiata'); }
  catch { showToast('Copia non disponibile in questo browser'); }
});

shareLastButton.addEventListener('click', async () => {
  if (!lastAssistantMessageText) return;
  if (navigator.share) {
    try { await navigator.share({ title: 'Assistente ASL5', text: lastAssistantMessageText }); }
    catch (error) { if (error && error.name !== 'AbortError') showToast('Condivisione non riuscita'); }
  } else {
    try { await navigator.clipboard.writeText(lastAssistantMessageText); showToast('Testo copiato: puoi incollarlo dove preferisci'); }
    catch { showToast('Condivisione non disponibile in questo browser'); }
  }
});

// Dettatura: usa il riconoscimento vocale integrato nel browser, se disponibile.
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  micButton.addEventListener('click', () => {
    const recognition = new SpeechRecognition();
    recognition.lang = 'it-IT'; recognition.interimResults = false; recognition.maxAlternatives = 1;
    micButton.disabled = true; micButton.textContent = '…';
    recognition.onresult = event => { questionInput.value = event.results[0][0].transcript; questionInput.focus(); };
    recognition.onerror = () => showToast('Dettatura non disponibile: riprova o scrivi la domanda');
    recognition.onend = () => { micButton.disabled = false; micButton.textContent = '⌁'; };
    recognition.start();
  });
} else {
  micButton.disabled = true;
  micButton.title = 'Dettatura vocale non supportata da questo browser';
}

// Stato di connessione: la guida locale continua a funzionare anche offline.
function updateConnectionStatus() {
  assistantStatus.textContent = navigator.onLine ? 'Guida locale disponibile · fonti online' : 'Modalità offline · i link potrebbero non aprirsi';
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

// Service worker: richiesto solo su HTTPS o localhost.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {
    assistantStatus.textContent = 'Guida locale disponibile · cache offline non attiva';
  }));
}

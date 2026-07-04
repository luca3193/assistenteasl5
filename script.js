const chatPanel = document.getElementById('chatPanel');
const questionInput = document.getElementById('questionInput');
const sendButton = document.getElementById('sendButton');
const micButton = document.getElementById('micButton');
const copyLastButton = document.getElementById('copyLast');
const shareLastButton = document.getElementById('shareLast');

// Placeholder: URL del backend da impostare quando disponibile
const BACKEND_URL = null; // es. "https://tuo-backend/ask"

let lastAssistantMessageText = '';

function addUserMessage(text) {
  const wrapper = document.createElement('div');
  wrapper.className = 'message message-user';

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.textContent = text;

  wrapper.appendChild(bubble);
  chatPanel.appendChild(wrapper);
  chatPanel.scrollTop = chatPanel.scrollHeight;
}

function addAssistantMessage(text, sourceUrl) {
  const wrapper = document.createElement('div');
  wrapper.className = 'message message-assistant';

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.innerHTML = text;

  const meta = document.createElement('div');
  meta.className = 'message-meta';

  const source = document.createElement('span');
  source.textContent = '📄 Fonte ufficiale';

  if (sourceUrl) {
    const link = document.createElement('a');
    link.className = 'meta-link';
    link.href = sourceUrl;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = '[Apri pagina]';
    meta.appendChild(source);
    meta.appendChild(link);
  } else {
    meta.appendChild(source);
    const span = document.createElement('span');
    span.textContent = ' (link disponibile nella versione completa)';
    meta.appendChild(span);
  }

  const feedbackBox = document.createElement('div');
  feedbackBox.className = 'feedback-buttons';
  const up = document.createElement('button');
  up.textContent = '👍';
  const down = document.createElement('button');
  down.textContent = '👎';
  feedbackBox.appendChild(up);
  feedbackBox.appendChild(down);

  meta.appendChild(feedbackBox);

  wrapper.appendChild(bubble);
  wrapper.appendChild(meta);
  chatPanel.appendChild(wrapper);

  lastAssistantMessageText = bubble.textContent;
  chatPanel.scrollTop = chatPanel.scrollHeight;
}

function buildDemoAnswer(question) {
  const lower = question.toLowerCase();

  if (lower.includes('casa della comunità') || lower.includes('luni')) {
    return {
      text:
        "La Casa della Comunità di Luni fa parte dei servizi territoriali della ASL5. In questa versione demo l'assistente non è ancora collegato al motore di ricerca interno, ma nella versione completa ti indicherà indirizzo, orari e recapiti aggiornati.",
      url: 'https://www.asl5.liguria.it/PerilCittadino.aspx',
    };
  }

  if (lower.includes('prenotaz') || lower.includes('cup')) {
    return {
      text:
        "Per prenotare visite ed esami puoi utilizzare i canali indicati dalla ASL5 (sportelli CUP, telefono, eventuale prenotazione online). La pagina 'Per il Cittadino' contiene le istruzioni aggiornate per le prenotazioni.",
      url: 'https://www.asl5.liguria.it/PerilCittadino.aspx',
    };
  }

  if (lower.includes('guardia medica') || lower.includes('continuità assistenziale')) {
    return {
      text:
        "La Guardia Medica (Continuità assistenziale) è gestita dalla ASL5. Nella versione completa l'assistente ti fornirà numeri e orari, sempre basandosi su quanto pubblicato sul sito ufficiale.",
      url: 'https://www.asl5.liguria.it/PerilCittadino.aspx',
    };
  }

  if (lower.includes('modulistica') || lower.includes('modulo')) {
    return {
      text:
        "La modulistica (richieste, autocertificazioni, ecc.) viene pubblicata sul sito istituzionale della ASL5. Nella versione completa l'assistente ti farà aprire direttamente la pagina del modulo che ti serve.",
      url: 'https://www.asl5.liguria.it/PerilCittadino.aspx',
    };
  }

  return {
    text:
      "Questa è una versione demo dell'assistente ASL5. La versione completa utilizzerà un motore di ricerca intelligente che consulta esclusivamente il sito istituzionale della ASL5, restituendo risposte aggiornate con indicazione della fonte ufficiale.",
    url: 'https://www.asl5.liguria.it/',
  };
}

async function sendQuestion() {
  const text = questionInput.value.trim();
  if (!text) return;

  addUserMessage(text);
  questionInput.value = '';

  if (!BACKEND_URL) {
    // Modalità demo: risposte predefinite + link alla fonte ufficiale ASL5
    const answer = buildDemoAnswer(text);
    addAssistantMessage(answer.text, answer.url);
    return;
  }

  try {
    const res = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question: text }),
    });

    if (!res.ok) {
      throw new Error('Errore di backend');
    }

    const data = await res.json();
    // Atteso: { answer: string, source_url: string }
    addAssistantMessage(data.answer || 'Nessuna risposta disponibile.', data.source_url);
  } catch (err) {
    addAssistantMessage(
      'Si è verificato un errore nel contattare il backend. Riprova più tardi.',
      null,
    );
  }
}

sendButton.addEventListener('click', sendQuestion);
questionInput.addEventListener('keydown', (evt) => {
  if (evt.key === 'Enter') {
    sendQuestion();
  }
});

// Categorie
const tiles = document.querySelectorAll('.tile');

tiles.forEach((tile) => {
  tile.addEventListener('click', () => {
    const q = tile.getAttribute('data-question');
    questionInput.value = q;
    sendQuestion();
  });
});

copyLastButton.addEventListener('click', async () => {
  if (!lastAssistantMessageText) return;
  try {
    await navigator.clipboard.writeText(lastAssistantMessageText);
    alert('Risposta copiata negli appunti.');
  } catch (err) {
    alert('Impossibile copiare negli appunti in questo contesto.');
  }
});

shareLastButton.addEventListener('click', async () => {
  if (!lastAssistantMessageText) return;

  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Assistente ASL5',
        text: lastAssistantMessageText,
      });
    } catch (err) {
      // ignorato
    }
  } else {
    alert('Condivisione nativa non supportata su questo dispositivo.');
  }
});

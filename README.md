# Assistente ASL5 2.0

Applicazione web statica e installabile (PWA), realizzata con HTML, CSS e JavaScript vanilla. Non richiede Android Studio, Android SDK, Node.js né un backend per la prima versione.

## Funzioni incluse

- Interfaccia responsive desktop e smartphone.
- Guida locale ricercabile con risposte e link alle pagine istituzionali ASL5.
- Categorie: CUP, ticket, esenzioni, ospedali, Case della Comunità, modulistica, medici/pediatri, liste d'attesa e contatti.
- Dettatura vocale quando supportata dal browser.
- Copia e condivisione delle risposte.
- Installazione come PWA e cache offline dell'interfaccia.
- Nessuna raccolta o memorizzazione delle domande; nessuna chiave API nel browser.

## Pubblicazione su GitHub Pages

1. Apri il repository `luca3193/assistenteasl5` su GitHub.
2. Carica i file e le cartelle contenuti in questo pacchetto nella **root** del repository, sovrascrivendo `index.html`, `style.css` e `script.js`.
3. Mantieni la cartella `assets/` con `icon.svg` e i file `manifest.webmanifest` e `sw.js` nella root.
4. Crea un commit sul branch `main`.
5. In GitHub apri **Settings → Pages**. Se non è già attivo, seleziona **Deploy from a branch**, branch `main`, cartella `/ (root)`, quindi salva.
6. Dopo la pubblicazione, apri il sito da un URL HTTPS. Il service worker e l'installazione PWA funzionano su HTTPS (o localhost).

Se GitHub Pages è configurato sul dominio predefinito dell'account, l'indirizzo atteso è `https://luca3193.github.io/assistenteasl5/`; verifica l'URL effettivo nella sezione Settings → Pages del repository.

## Installazione su Android

Apri la pagina pubblicata con Chrome. Dal menu del browser scegli **Installa app** oppure **Aggiungi a schermata Home**. La voce può variare in base alla versione del browser.

## Anteprima sul computer

Dalla cartella del progetto avvia un server statico:

```bash
python -m http.server 8000
```

Apri `http://localhost:8000` nel browser.

## Aggiornamento delle informazioni

Le risposte sono contenute nell'array `KNOWLEDGE_BASE` in `script.js`. Ogni scheda contiene titolo, parole chiave, testo e URL di fonte. Prima di modificare numeri, recapiti, orari o procedure, controlla il contenuto della pagina istituzionale collegata e aggiorna la scheda corrispondente. Non aggiungere contenuti sanitari personalizzati o dati identificativi.

## Limiti della versione 2.0

Questa versione usa una ricerca locale per parole chiave: **non è ancora un chatbot basato su intelligenza artificiale** e non consulta automaticamente il sito ASL5 in tempo reale. Le informazioni inserite nella guida sono orientative e devono essere riverificate sulle fonti ufficiali. Per una futura ricerca AI servirà un backend serverless che mantenga le chiavi e le eventuali credenziali fuori dal codice pubblico.

## Nota di indipendenza e privacy

Il progetto è indipendente e non è affiliato, approvato né gestito da ASL 5 Spezzino. Non sostituisce i canali ufficiali, le indicazioni del personale sanitario o i servizi di emergenza. Evitare di inserire nella chat dati sanitari, codici fiscali, recapiti personali o altre informazioni riservate. Le domande restano nel browser durante la sessione e non vengono inviate a un server.

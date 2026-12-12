---
titolo: "Timecode, ciak e sincrono: audio e video allineati dal set alla post"
parola_evidenziata: "Timecode, ciak e sincrono"
titolo_seo: "Timecode, ciak e sincrono: come allineare audio e video dal set alla post | Riccardo Vojvoda"
descrizione_seo: "Come sincronizzare l'audio di un registratore esterno con il video: ciak, audio in camera o timecode, le tre fasi della post e cosa serve dal montaggio per la post-produzione audio."
date: 2026-12-22
copertina: timecode-ciak-sincrono-set.jpg
copertinaAlt: "Su una scala di un palazzo storico, il fonico con la cuffia regge il boom con il microfono mentre il ciak giallo viene letto da un collega; a sinistra un uomo con la giacca imbottita indica verso l'alto"
copertinaCredito: "Foto di Riccardo Vojvoda"
chiave: articolo-s25
categoria: Presa diretta
per_chi: ["montatore", "regista-produzione"]
argomento: ["presa-diretta"]
tags: ["approfondimenti", "timecode", "ciak", "sincrono", "sincronizzazione audio video", "presa diretta", "registratore esterno", "DaVinci Resolve", "Premiere Pro", "AAF", "post-produzione audio"]
domande_faq:
  - d: "Come si sincronizza l'audio di un registratore esterno con il video?"
    r: "Si confronta la forma d'onda dell'audio registrato dalla camera con quella del registratore, oppure si usa il timecode se le macchine lo condividono. DaVinci Resolve (Auto Sync Audio) e Premiere Pro (Merge Clips) lo fanno in automatico. Se non c'è audio in camera, si allinea a mano sul colpo del ciak."
  - d: "Serve il timecode per sincronizzare audio e video?"
    r: "Basta un ciak o un audio di riferimento in camera, e i programmi sincronizzano sulla forma d'onda. Il timecode rende il lavoro più rapido e preciso, e conviene con più camere o riprese lunghe."
  - d: "Il ciak serve ancora se c'è il timecode?"
    r: "Sì. Dà un riferimento di sincrono visibile e udibile, e porta scritte scena, inquadratura e take, che il montatore legge a colpo d'occhio. Se all'inizio non si può battere, si batte in coda, a testa in giù."
  - d: "Chi deve sincronizzare l'audio con il video?"
    r: "Chi si occupa del video, il montatore o un assistente, prima di montare. L'ordine è: sincronizzazione di tutti i file audio sotto le clip, montaggio video, post-produzione audio."
  - d: "Cosa deve contenere l'AAF per la post-produzione audio?"
    r: "Tutte le tracce del registratore sotto ogni clip, anche quelle non usate in montaggio, con i nomi originali dei file. Così chi fa l'audio sceglie il microfono migliore e ritrova le alternative sul bollettino sonoro."
---
Quando audio e video si registrano su macchine diverse, registratore e camera, in montaggio vanno rimessi insieme: è la sincronizzazione. Un ciak, l'audio in camera o il timecode la rendono quasi automatica. Tutte le tracce della presa diretta sotto le clip, con i nomi originali dei file, permettono poi a chi fa la post audio di ritrovare ogni microfono e ogni take.

<div class="riquadro">

**La risposta in breve.** Sul set basta un ciak ben visibile, oppure un audio di riferimento in camera: DaVinci Resolve e Premiere Pro, ad esempio, sincronizzano confrontando le forme d'onda. Il timecode condiviso tra registratore e camere rende tutto più rapido e preciso. In post l'ordine è fisso: prima si sincronizzano tutti i file audio sotto le clip, con i nomi originali, poi si monta il video, poi si fa la post-produzione audio.

</div>

Cosa fa il fonico sul set è nella [guida sulla presa diretta in fiction](/guide/presa-diretta-fiction-cosa-fa-il-fonico-sul-set/). Qui parlo del passaggio tra set e montaggio, per chi gira da solo con un registratore esterno e per chi monta.

## Due abitudini che mi fanno partire subito

- **Tutte le tracce sotto la clip.** Ogni take della presa diretta ha più file: il boom, i radiomicrofoni, a volte un mix. Se sotto la clip video ci sono tutti, nell'AAF mi arrivano già pronti e posso lavorare su boom e lavalier senza problemi.
- **I nomi originali dei file.** Il nome del file del registratore rimanda al [bollettino sonoro](/guide/bollettino-sonoro-presa-diretta-cosa-contiene/). Se resta quello, dal montato ritrovo in pochi secondi la take, le alternative e le note del fonico.

Con queste due attenzioni montato e presa diretta parlano la stessa lingua, e il tempo della post va tutto sul suono.

## Le tre fasi della post, in quest'ordine

1. **Sincronizzazione.** Tutti i file audio disponibili sotto ogni clip video, con i nomi originali. Se ne occupa chi lavora sul video, montatore o assistente, prima di montare.
2. **Montaggio video.**
3. **Post-produzione audio.** Riparto dall'AAF con le clip già allineate e ritrovo le alternative grazie ai nomi e al bollettino sonoro (rapporto di edizione).

Con la prima fase completa, la terza parte subito e il budget va dove si sente. Per questo, quando inizio un lavoro, ne parlo con chi monta già dal primo giorno.

## Sul set: il minimo che basta

Valgono tutti gli strumenti: generatori di timecode, ciak elettronico, ciak classico. Per un videomaker con una mirrorless e un registratore esterno bastano due cose:

- un ciak, battuto bene;
- l'audio della camera acceso, con il suo microfono oppure, meglio, con un'uscita del registratore collegata all'ingresso audio della camera, via cavo o wireless.

Con queste due cose i programmi di montaggio confrontano la forma d'onda della camera con quella del registratore e allineano da soli. Il ciak dà un colpo netto nell'audio e un fotogramma preciso nel video. E porta scritte scena, inquadratura e take, che il montatore legge a colpo d'occhio: per questo serve anche quando c'è il timecode. Si batte in campo, leggibile, con un colpo secco. Se all'inizio non si può, si batte in coda, a testa in giù, così chi monta capisce che il riferimento è alla fine.

## Il timecode: quando conviene

Il timecode scrive lo stesso orario, fotogramma per fotogramma, in ogni file: registratore e camere. Con un generatore su ogni macchina (Tentacle, Deity, Ambient), allineati tra loro a inizio giornata (jam sync), la sincronizzazione in post è quasi immediata e funziona anche quando l'audio della camera è inutilizzabile.

- Gli orologi interni delle camere tendono a scostarsi nel corso della giornata. I generatori dedicati dichiarano meno di un fotogramma di scarto in 24 ore.
- I generatori si impostano sullo stesso frame rate della camera.
- Dopo la pausa pranzo o un cambio di batteria conviene controllare che tutte le macchine segnino lo stesso orario.

Con più camere o riprese lunghe il timecode ripaga in fretta. Su un lavoro piccolo bastano un po' di attenzione e un ciak.

## Frequenza di campionamento e frame rate

Salvo richieste particolari registro a 48 kHz e 24 bit, lo standard dell'audio per il video, chiesto anche dalle specifiche di Netflix per la presa diretta. Il frame rate lo decide il reparto video: in Europa di solito 25 o 50 fotogrammi al secondo, o multipli per gli slow motion; negli Stati Uniti 30 (29,97). Come fonico mi occupo delle questioni tecniche dell'audio, e chiedo il frame rate solo per impostare il timecode.

## In post: chi sincronizza e come

La sincronizzazione la fa il montatore, o chi per lui, prima di montare. In DaVinci Resolve, nella pagina Media, si selezionano le clip e con il tasto destro si sceglie Auto Sync Audio, in base alla forma d'onda o al timecode: la variante Append Tracks aggiunge le tracce del registratore e tiene anche l'audio della camera. In Premiere Pro si usa Merge Clips, sempre per forma d'onda o per timecode.

Cosa mi serve dal montaggio:

- tutte le tracce del registratore sotto ogni clip, anche quelle che in montaggio non si ascoltano;
- i nomi originali dei file audio;
- l'AAF esportato come spiego nella [guida all'esportazione dell'AAF](/guide/come-esportare-aaf-premiere-resolve-avid-final-cut/).

Stai preparando un girato con l'audio separato, o hai un montato pronto per la post audio? [Scrivimi](/contatti/).

## Fonti

<ul class="fonti">
<li>Blackmagic Design, manuale di DaVinci Resolve, Auto Sync Audio (blackmagicdesign.com)</li>
<li>Adobe, guida di Premiere Pro, sincronizzare audio e video con Merge Clips (helpx.adobe.com)</li>
<li>Tentacle Sync, scheda del generatore di timecode Sync E (tentaclesync.com)</li>
<li>Netflix, Live Action Production Sound Best Practices (backlothelp.netflix.com)</li>
<li>RØDE, What is timecode and why do you need it (rode.com)</li>
</ul>

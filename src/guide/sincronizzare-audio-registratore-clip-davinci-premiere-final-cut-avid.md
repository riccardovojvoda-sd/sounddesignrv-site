---
titolo: "Sincronizzare l'audio del registratore alle clip in DaVinci Resolve, Premiere Pro, Final Cut Pro e Avid, senza perdere i nomi dei file"
parola_evidenziata: "Sincronizzare l'audio"
titolo_seo: "Sincronizzare l'audio del registratore alle clip video | Riccardo Vojvoda"
descrizione_seo: "Come sincronizzare l'audio del registratore alle clip in DaVinci Resolve, Premiere Pro, Final Cut Pro e Avid, tenendo i nomi dei file fino all'AAF."
date: 2027-01-19
copertina: sincronizzare-audio-timeline-premiere.jpg
copertinaAlt: "Timeline di Premiere Pro vista da vicino, con le clip video sopra e le forme d'onda dell'audio allineate sotto"
copertinaCredito: "Foto: Peter Stumpf, Unsplash"
chiave: articolo-s57
categoria: Presa diretta
per_chi: ["montatore", "regista-produzione"]
argomento: ["presa-diretta", "consegna-materiali"]
tags: ["approfondimenti", "sincronizzazione audio", "DaVinci Resolve", "Premiere Pro", "Final Cut Pro", "Avid Media Composer", "presa diretta", "poly wav", "AAF", "montatore"]
domande_faq:
  - d: "Come si sincronizza l'audio di un registratore esterno in DaVinci Resolve?"
    r: "Nella pagina Media si fa tasto destro sul bin con audio e video e si sceglie Auto Sync Audio, con Timecode o Waveform in Synchronize Using. Retain embedded audio tiene anche l'audio della camera su una traccia a parte."
  - d: "Come vedo il nome del file audio originale dopo la sincronizzazione in Resolve?"
    r: "Nel Media Pool in vista elenco, colonna Synced Audio. Sulla timeline si attivano View > Show File Names e View > Overlay Synced Audio File Names. Nell'AAF del preset Pro Tools i file audio prendono il nome del file sincronizzato."
  - d: "In Premiere Pro conviene Merge Clips o Synchronize?"
    r: "Merge Clips sincronizza per In Point, Out Point, Timecode o Clip Marker, e la clip unita prende il nome della clip video. Per la forma d'onda si usa Clip > Synchronize nella sequenza, con l'opzione Audio: ogni clip audio resta il file del registratore con il suo nome."
  - d: "Final Cut Pro tiene i nomi dei microfoni del registratore?"
    r: "Sì, se in Settings, Import, è attiva \"Assign iXML track names if available\": i nomi dei canali scritti dal registratore diventano sottoruoli. La sincronizzazione si fa con Clip > Synchronize Clips, e l'AAF si ottiene con X2Pro."
  - d: "Come si sincronizza l'audio della presa diretta in Avid Media Composer?"
    r: "Si selezionano nel bin le clip video e audio e si sceglie Clip > AutoSync, con Source Timecode, Inpoints o Waveform Analysis. Il sottoclip prende l'estensione .sync.1, e la colonna Source File mostra il nome originale del file audio."
---
Il registratore della presa diretta scrive un file per ogni take, spesso un polywav con un canale per microfono. Se il suo nome arriva intatto fino all'AAF, chi fa la post audio ritrova in pochi secondi la take e le alternative. Ecco come sincronizzarlo alle clip video, programma per programma.

<div class="riquadro">

**La risposta in breve.** In tutti e quattro i programmi si sincronizza con il metodo più comodo tra timecode, ciak e forma d'onda, e si imposta un canale mono per ogni microfono. DaVinci Resolve usa Auto Sync Audio, Premiere Pro Merge Clips o Synchronize, Final Cut Pro Synchronize Clips, Avid Media Composer AutoSync. Prima dell'AAF finale, una prova su 2 o 3 clip mostra se le clip audio portano ancora il nome del file del registratore.

</div>

Come scegliere tra timecode, ciak e forma d'onda è nella [guida su timecode, ciak e sincrono](/guide/timecode-ciak-sincrono-audio-video-dal-set-alla-post/); come nominare le take e cosa consegnare al montatore, nella [guida sulle take audio](/guide/organizzare-take-audio-dal-set-al-montaggio-cosa-consegnare-al-montatore/).

## Prima di sincronizzare, in ogni programma

- **I file come escono dal registratore.** Take-001, Take-002 e così via sono il collegamento con il [bollettino sonoro](/guide/bollettino-sonoro-presa-diretta-cosa-contiene/).
- **Un canale mono per ogni microfono**, ognuno sulla sua traccia.
- **Il metodo più comodo** tra timecode, forma d'onda dell'audio in camera e colpo del ciak.
- **Le tracce** con lo stesso nome con cui sono arrivate al montaggio.

## DaVinci Resolve

Passaggi del manuale di DaVinci Resolve 21, pagina Media.

1. Tasto destro sulle clip audio, Clip Attributes, scheda Audio: formato Mono per ogni canale, così ogni microfono ha la sua traccia.
2. Tasto destro sul bin con audio e video (o su più bin selezionati), Auto Sync Audio. In Synchronize Using si sceglie Timecode o Waveform.
3. Per il ciak senza timecode né audio in camera: In, Out o Marker sul colpo, in entrambe le clip. Si sincronizza una coppia per volta, con tasto destro, Audio Sync > Auto Sync Audio.
4. Retain embedded audio tiene l'audio della camera su una traccia a parte. Con Retain Video Metadata spento, la clip video prende scena e take dal file audio. Poi Sync.

Dove si legge il nome del file del registratore:

- nel Media Pool in vista elenco, colonna Synced Audio;
- con tasto destro sulla clip video, Audio Sync > Reveal synced audio in Media Pool;
- sulla timeline, con View > Show File Names e poi View > Overlay Synced Audio File Names.

Nell'AAF esportato con il preset Pro Tools della pagina Deliver, i file audio prendono nome e timecode del file sincronizzato, e ogni traccia porta il nome che le si è dato.

## Premiere Pro

1. Nel pannello Progetto, tasto destro sul polywav, Modify > Audio Channels: formato Mono, una clip per canale.
2. Con timecode o ciak segnato: si selezionano video e audio nel pannello Progetto e si sceglie Clip > Merge Clips. Come punto di sincronizzazione si usa In Point, Out Point, Timecode o Clip Marker; Remove Audio from AV Clip toglie l'audio della camera. La clip unita prende il nome della clip video e non si può più risincronizzare.
3. Con la forma d'onda: Merge Clips non la usa. Si mettono video e audio in una sequenza, si selezionano, si sceglie Clip > Synchronize con l'opzione Audio, poi Clip > Link per tenerli insieme.

Con Synchronize ogni clip audio della sequenza resta il file del registratore, con il suo nome. Le clip unite vanno appiattite prima dell'esportazione (guida sull'AAF, più sotto).

## Final Cut Pro

1. Prima di importare: Final Cut Pro > Settings (Comando-virgola), Import, sezione Audio Roles, spunta su "Assign iXML track names if available". I nomi dei canali scritti dal registratore diventano sottoruoli, ognuno sul suo canale.
2. Nel browser si selezionano video e audio e si sceglie Clip > Synchronize Clips (Opzione-Comando-G). "Use audio for synchronization" usa la forma d'onda; "Disable audio components on AV clips" spegne l'audio della camera. Con le impostazioni personalizzate si sceglie Timecode o First Marker on the Clip.
3. Togliendo la spunta da "Hide original clips", i file originali restano visibili nel browser.
4. Con la clip in timeline, nell'Audio inspector, sezione Audio Configuration, menu Channels: Mono, così ogni microfono è un componente a sé.

Clip > Open Clip mostra cosa c'è dentro la clip sincronizzata. L'AAF si ottiene con X2Pro, che trasforma i ruoli in gruppi di tracce.

## Avid Media Composer

1. Collegare (link) o importare direttamente i polywav: così la colonna Source File del bin riporta il nome originale del file, estensione compresa. Conviene tenerla visibile accanto al nome della clip.
2. Selezionare nel bin le clip video e audio e scegliere Clip > AutoSync. Nella finestra Sync Selection: Source Timecode se c'è un timecode comune, Inpoints se il colpo del ciak è segnato su entrambe, Waveform Analysis (da Media Composer 8.10) per la forma d'onda.
3. Il sottoclip sincronizzato prende l'estensione .sync.1, .sync.2 e così via.

## La prova su 2 o 3 clip

Quando il montaggio è in corso, chiedo al montatore un AAF di prova con 2 o 3 clip, prima dell'esportazione finale. Controllo che:

- ci sia un canale mono per ogni microfono;
- le clip audio portino il nome del file del registratore;
- le tracce abbiano lo stesso nome con cui sono arrivate al montaggio;
- ci siano almeno 5 secondi di handles prima e dopo ogni clip.

Le opzioni per l'esportazione finale sono nella [guida su come esportare l'AAF](/guide/come-esportare-aaf-premiere-resolve-avid-final-cut/).

## Il messaggio da copiare per il montatore

<div class="riquadro">

Ciao, per la sincronizzazione usa il metodo che ti è più comodo tra timecode, ciak e forma d'onda. Ti chiedo un canale mono per ogni microfono e di lasciare alle clip audio il nome del file del registratore (Take-001, Take-002...), con le tracce chiamate come ti arrivano. Quando hai 2 o 3 clip montate mi mandi un AAF di prova con almeno 5 secondi di handles? Lo controllo e ti confermo le opzioni per quello finale. Grazie!

</div>

Stai per sincronizzare un girato e vuoi fare la prova dell'AAF prima di partire? [Scrivimi](/contatti/).

## Fonti

<ul class="fonti">
<li>Blackmagic Design, DaVinci Resolve 21 Reference Manual, Syncing Audio and Video e preset Pro Tools (blackmagicdesign.com)</li>
<li>Adobe, guida di Premiere, Merge Clips, Synchronize e Modify Audio Channels (helpx.adobe.com)</li>
<li>Apple, Final Cut Pro User Guide, Sync audio and video (support.apple.com)</li>
<li>Apple, Final Cut Pro User Guide, ruoli audio da iXML e configurazione dei canali (support.apple.com)</li>
<li>Avid, New in Media Composer v8.10, AutoSync con Waveform Analysis (resources.avid.com)</li>
<li>Avid, File-based Workflows Guide, colonna Source File (resources.avid.com)</li>
</ul>

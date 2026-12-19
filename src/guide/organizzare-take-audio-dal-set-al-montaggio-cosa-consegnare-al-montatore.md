---
titolo: "Dal set al montaggio: come organizzare le take audio e cosa consegnare al montatore"
parola_evidenziata: "organizzare le take audio"
titolo_seo: "Organizzare le take audio sul set e consegnarle al montatore | Riccardo Vojvoda"
descrizione_seo: "Come nominare le take audio sul set, cosa scrivere nel bollettino sonoro e cosa consegnare al montatore: poly WAV o tracce mono, handles, prova di AAF."
date: 2027-01-05
copertina: take-audio-timeline-resolve.jpg
copertinaAlt: "Timeline di DaVinci Resolve con le clip video in blu, l'audio originale della camera e sotto una traccia verde per ogni microfono della presa diretta"
chiave: articolo-s59
categoria: Presa diretta
per_chi: ["montatore", "regista-produzione"]
argomento: ["presa-diretta", "consegna-materiali"]
tags: ["approfondimenti", "take audio", "presa diretta", "bollettino sonoro", "poly wav", "metadata audio", "montatore", "AAF", "handles", "post-produzione audio"]
domande_faq:
  - d: "Come si nominano le take audio sul set?"
    r: "Con un nome base e un numero che aumenta a ogni registrazione, in ordine cronologico. Scena, microfoni e altre note vanno nel bollettino sonoro, oppure nei metadata se c'è una persona dedicata al mixer."
  - d: "Come si collega la take audio alla take video?"
    r: "Con il ciak letto a voce, con una colonna del bollettino che riporta il numero della clip video, o con un timecode comune tra camera e registratore. Usarne almeno due mette al sicuro."
  - d: "Il montatore deve tenere tutte le tracce dei microfoni?"
    r: "Sì, una traccia mono per ogni microfono. Nel montaggio dei dialoghi si sceglie il microfono migliore per ogni battuta. In fase di montaggio video si può ascoltare solo il boom o il mix e mutare le tracce dei lavalier, per comodità."
  - d: "Quanti secondi di handles servono?"
    r: "Almeno 5 secondi prima e dopo ogni clip. Servono per le dissolvenze e per recuperare il rumore d'ambiente della scena."
  - d: "Perché fare una prova di AAF prima della consegna?"
    r: "Perché su 2 o 3 clip si controllano in pochi minuti tracce, nomi e handles, e si scelgono le opzioni giuste per l'esportazione finale."
---
Una ripresa audio vale quanto è facile ritrovarla. Tra il set e il mix passano settimane, a volte mesi, e chi apre la cartella spesso sul set non c'era. Bastano poche abitudini, decise prima del primo ciak, perché ogni battuta torni al suo posto in pochi secondi.

<div class="riquadro">

**La risposta in breve.** Lascia le take in ordine cronologico con una numerazione che cresce, compila un bollettino sonoro che riporti anche il numero della take video se possibile, consegna al montatore il poly WAV o un canale mono per ogni microfono e chiedi che i nomi dei file restino uguali fino all'AAF. Prima di partire con tutto il lavoro, fai una prova di AAF su un montaggio di 2 o 3 clip.

</div>

## Da solo sul set: ordine cronologico e numeri che crescono

Quando sono da solo, con il microfono sul boom e il registratore a tracolla, tengo il sistema più semplice possibile:

- un nome base per il progetto o per la giornata;
- un numero che aumenta a ogni registrazione;
- le take in ordine cronologico, dalla prima all'ultima;
- le informazioni su scena, microfoni, personaggi e azione nel bollettino sonoro.

I metadata, cioè le informazioni scritte dentro il file audio (scena, take, note, nome della traccia), chiedono tempo. Su un MixPre si può collegare una tastiera esterna e scriverli in fretta, ma da solo le mani mi servono per il boom, e nelle pause non sempre c'è il tempo per compilare. Se la produzione li richiede, li completo in un secondo momento.

## Con più persone: metadata completi

Su un set più strutturato i compiti si dividono. Il microfonista segue gli attori con il boom e sistema i radiomicrofoni; il fonico di presa diretta sta al mixer, controlla i livelli e cura la registrazione.

Chi è al mixer ha le mani libere per scrivere scena, take e note mentre si gira. In questo caso inserire i metadata è un segno di professionalità, e in post si nota: il montatore cerca "scena 12" e trova tutto. Come si fa su ogni registratore lo spiego nella prossima guida, quella sui metadata.

## Il bollettino sonoro, con il numero della take video

Il bollettino è il documento che riporta a una take nel modo più semplice. Cosa scriverci, colonna per colonna, è nella [guida sul bollettino sonoro](/guide/bollettino-sonoro-presa-diretta-cosa-contiene/). Se possibile, giova avere una colonna in più: **il numero della take video corrispondente**.

Audio e video hanno numerazioni diverse: il registratore conta le sue registrazioni, la camera le sue clip. Per collegarle ci sono tre strade, che si possono usare insieme:

- **Il ciak letto a voce.** Scena e take finiscono registrate sia in camera sia nel registratore, e restano lì per sempre.
- **La colonna nel bollettino.** Accanto alla take audio si scrive il nome o il numero della clip video. Se le camere sono due, due colonne.
- **Il timecode comune.** Se camera e registratore condividono lo stesso orario, il software li accoppia da solo. Ne parlo nella [guida su timecode e ciak](/guide/timecode-ciak-sincrono-audio-video-dal-set-alla-post/).

Per compilare quella colonna mentre si gira serve un assistente che si occupi anche del ciak: qualcuno che stia vicino alla camera, legga il numero della clip e lo scriva subito. Vale la pena deciderlo con la produzione prima delle riprese.

## Cosa consegnare al montatore

- **Un poly WAV per ogni clip.** Contiene tutti i microfoni registrati in un file multicanale.
- **Un canale mono per ogni microfono.** Boom, radiomicrofono 1, radiomicrofono 2: ognuno sulla sua traccia.
- **I nomi originali dei file.** Gli stessi dal registratore alla timeline, e dalla timeline all'AAF.
- **Il bollettino sonoro in PDF**, nella stessa cartella dell'audio, o condiviso in cloud: io uso Google Fogli.
- **Tutte le take della presa diretta**, comprese le alternative: spesso la parola pulita che cerco è in una take scartata.

Quando il montaggio è chiuso, il materiale torna a me con l'AAF: le clip montate, una traccia mono per microfono, con almeno 5 secondi di handles (l'audio in più prima e dopo il taglio). L'elenco completo è nella guida su [cosa consegnare al sound designer](/guide/cosa-consegnare-al-sound-designer-aaf-handles-presa-diretta/).

Se nomi e bollettino sono in ordine, ritrovare un'alternativa della stessa scena mi porta via poco: leggo il nome della clip nell'AAF, cerco la riga nel bollettino e apro le take vicine.

## La prova di AAF su 2 o 3 clip

Prima che il montaggio sia inoltrato, chiedo al montatore un AAF di prova, solo 2 o 3 clip. In pochi minuti vediamo insieme:

1. se le tracce arrivano separate, una per microfono;
2. se i nomi dei file sono quelli del set;
3. se ci sono gli handles;
4. quali opzioni usare nell'esportazione finale.

Se con il montatore lavoro per la prima volta, la prova serve ancora di più: ognuno ha le sue abitudini, me compreso, e così ci accordiamo quando cambiare è facile. Le opzioni di ogni software sono nella guida su [come esportare l'AAF](/guide/come-esportare-aaf-premiere-resolve-avid-final-cut/).

## Il messaggio da copiare e mandare al montatore

Un montatore esperto sa già cosa fare, e se gli manca un'informazione basta che mi scriva. Per partire allineati, questo messaggio basta:

<div class="riquadro">

Ciao, ti mando l'audio di presa diretta con il bollettino sonoro in PDF. Ogni microfono è su un canale mono separato e nel bollettino trovi la take video corrispondente. Ti chiedo di tenere i nomi originali dei file e tutte le tracce dei microfoni nel montaggio. Quando hai 2 o 3 clip montate mi mandi un AAF di prova, con 5 secondi di handles? Lo controllo e ti confermo le opzioni per quello finale. Se hai dubbi scrivimi. Grazie!

</div>

## In sintesi

- Sul set: ordine cronologico e numeri che crescono.
- Nel bollettino: microfoni, scena, note e, se puoi, numero della take video.
- Al montatore: canali mono, nomi originali, tutte le take.
- Prima dell'esportazione finale: una prova di AAF su 2 o 3 clip.

Stai preparando le riprese e vuoi decidere insieme come organizzare l'audio? [Scrivimi](/contatti/): con una telefonata prima del set sistemiamo tutto.

## Fonti

<ul class="fonti">
<li>Regione Lazio, profili professionali del cinema e dell'audiovisivo (fonico di presa diretta, microfonista), DGR 795 del 31/10/2008, allegato 6</li>
<li>Sound Devices, MixPre II Series User Guide v8.00</li>
</ul>

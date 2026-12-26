---
titolo: "Stem audio per il video: cosa sono e perché chiederli sempre alla consegna"
parola_evidenziata: "Stem audio"
titolo_seo: "Stem audio per il video: cosa sono, quali chiedere e come usarli | Riccardo Vojvoda"
descrizione_seo: "Cosa sono gli stem audio di un video, quali si consegnano (voce, musica, effetti, M&E), come si preparano e come rimetterli insieme con il guadagno e il limiter giusti. E perché chiederli già nel brief."
date: 2027-02-09
copertina: stem-audio-tre-gruppi-colorati.jpg
copertinaAlt: "Tre gruppi di aste sottili, verde acqua, arancio e rosso, in una stanza bianca vista dall'alto, con una persona in piedi tra le file"
copertinaCredito: "Immagine generata con l'AI (FLUX.2)"
chiave: articolo-s29
categoria: Consegna dei materiali
per_chi: ["agenzia", "regista-produzione"]
argomento: ["consegna-materiali", "mix-loudness"]
tags: ["approfondimenti", "stem audio", "stem", "M&E", "mix audio", "post-produzione audio", "consegna audio", "spot", "video aziendale", "versioni in lingua", "limiter", "true peak", "LUFS"]
domande_faq:
  - d: "Cosa sono gli stem audio di un video?"
    r: "Sono le parti del mix finale su file separati, di solito voce, musica ed effetti. Sono già mixate, hanno la stessa durata e partono dallo stesso punto, quindi si caricano sulla timeline già a sincrono."
  - d: "Che differenza c'è tra stem e mix finale?"
    r: "Il mix finale è un file unico con tutta la colonna sonora. Gli stem sono lo stesso mix diviso per famiglie di suono: permettono di cambiare una parte, come la voce o la musica, lasciando intatto il resto."
  - d: "Cos'è la versione M&E?"
    r: "È il mix senza voce, solo musica ed effetti (music and effects), e serve per doppiare fiction e documentari. Mantiene gli abbassamenti di volume del mix originale, così la voce nuova trova già il suo spazio. Negli spot si usano gli stem di musica ed effetti."
  - d: "Serve un limiter quando si rimettono insieme gli stem?"
    r: "Sì, un limiter true peak sul master, dopo la somma, con il ceiling a -1 dBTP o al valore chiesto dalle specifiche di consegna. Sommando gli stem i picchi possono superare il massimo e creare clic digitali."
  - d: "Si possono avere gli stem a lavoro già consegnato?"
    r: "Sì, se chi ha fatto il mix ha conservato il progetto. Dopo anni i plugin potrebbero non essere più compatibili, quindi conviene chiederli nel brief e riceverli insieme al master."
---
Gli stem sono le parti del mix finale consegnate su file separati: voce, musica, effetti. Con gli stem puoi cambiare il montaggio, sostituire la musica o preparare una versione in un'altra lingua partendo da suoni già mixati. Qui trovi quali chiedere, come li preparo io e come rimetterli insieme.

<div class="riquadro">

**La risposta in breve.** Gli stem sono le tracce separate del mix finale di un video, di solito voce, musica ed effetti divisi per tipo, tutte della stessa durata e allineate. Servono a cambiare voce o musica, fare versioni in lingua e nuovi tagli anche mesi dopo. Per spot e contenuti YouTube li esporto senza il guadagno finale e indico quanti dB aggiungere per arrivare ai LUFS di destinazione. Chi li rimonta mette un limiter true peak sul master, con il ceiling a -1 dBTP. Vanno chiesti nel brief, così entrano nel preventivo.

</div>

## Stem, mix finale e AAF

- **Mix finale**: un file unico, la colonna sonora completa come la sente il pubblico.
- **Stem**: lo stesso mix diviso per famiglie di suono. Per MovieLabs, il consorzio tecnico dei grandi studi di Hollywood, uno stem è una componente già mixata della colonna sonora: ha dentro volumi, equalizzazione, riverberi e automazioni.
- **AAF**: va nella direzione opposta. È il file con cui il montaggio passa all'audio le clip originali, ancora da lavorare. Come prepararlo è nella [guida su cosa consegnare al sound designer](/guide/cosa-consegnare-al-sound-designer-aaf-handles-presa-diretta/).

## Quali stem si consegnano

Quando gli stem sono previsti nel preventivo, ne esporto uno per categoria. In quelli di musica ed effetti tolgo gli abbassamenti di volume che facevano spazio alla voce: il livello resta continuo e chi cambia la voce decide da sé dove far scendere la musica.

- **Voce**: speaker, dialoghi, interviste.
- **Musica**.
- **Effetti e sound design**: tutto quello che non è voce né musica. Gli ambienti hanno uno stem loro. Foley, whoosh e altri effetti: uno stem per categoria se si sovrappongono, uno solo per tutti se non si sovrappongono mai.

Per fiction e documentari da doppiare si aggiunge la **M&E** (music and effects), cioè il mix senza voce. Qui gli abbassamenti di volume restano dove erano nel mix originale: la voce nuova entra al posto della vecchia e trova già il suo spazio. Negli spot e nei video commerciali la M&E classica non si fa: per un'altra lingua si usano gli stem di musica ed effetti.

Per i lavori destinati alle piattaforme le richieste sono già scritte nelle specifiche di consegna. Netflix, per esempio, chiede gli stem di dialoghi, musica ed effetti e una M&E completa.

## Cosa ci fai dopo la consegna

- **Cambi speaker o testo**: si sostituisce lo stem della voce, musica ed effetti restano quelli approvati.
- **Sostituisci la musica**: licenza scaduta, mezzo nuovo da coprire, cambio di direzione. Cosa controllare nella licenza è nella [guida alla musica per il video aziendale](/guide/musica-video-aziendale-royalty-free-libreria-commissione-siae-ads/).
- **Fai una versione in lingua**: la voce nuova si registra sullo stesso montato e si mixa sopra gli stem di musica ed effetti. Per fiction e documentari si parte dalla M&E.
- **Fai nuovi tagli**: un 20 secondi, un teaser, una versione per i social. Gli stem si caricano nella sessione di montaggio e si riparte da lì.

## Come li preparo

- **Formato**: WAV a 48 kHz, la frequenza di riferimento per l'audio professionale legato al video (raccomandazione AES5), e 24 bit.
- **Stessa durata e stesso punto di partenza**: anche se uno stem tace per i primi secondi. Messi sulla timeline dal primo fotogramma, sono già a sincrono.
- **Livelli del mix**: a parte gli abbassamenti sotto la voce, le proporzioni tra voce, musica ed effetti sono quelle approvate. Gli stem non vanno normalizzati uno per uno, altrimenti l'equilibrio si perde.
- **Limiter e guadagno**: il limiter sul master resta sempre acceso, per sicurezza. Negli spot e nei contenuti per YouTube tolgo il guadagno finale e comunico quanti dB aggiungere per arrivare ai LUFS di destinazione. Fiction e documentari li mixo in uno studio calibrato, già tendenzialmente al livello corretto: è difficile che ci sia un guadagno da aggiungere.
- **Nomi parlanti**: progetto, durata e contenuto, per esempio SPOT_30s_STEM_VOCE.wav, SPOT_30s_STEM_MUSICA.wav, SPOT_30s_STEM_FX.wav.

## Come rimetterli insieme

Il limiter è l'ultimo passaggio del mix e tiene i picchi sotto una soglia. Quando esporto gli stem, però, ogni file ci passa da solo: una volta sommati, i picchi possono superare di nuovo il massimo e creare dei clic digitali. Per questo serve un altro limiter alla fine, dopo la somma:

1. Carica tutti gli stem dal primo fotogramma, con i volumi a zero dB.
2. Fai la modifica (voce nuova, musica nuova, taglio) e abbassa musica ed effetti sotto la voce dove serve.
3. Se ti ho indicato dei dB di guadagno, aggiungili sul master.
4. Dopo il guadagno metti un limiter true peak, con il ceiling a -1 dBTP.
5. Misura i LUFS: se hai cambiato voce o musica, il guadagno può richiedere un ritocco.

Se il video va in TV o su una piattaforma con specifiche proprie, il ceiling lo decidono quelle: i valori sono nella [guida ai LUFS per ogni destinazione](/guide/a-quanti-lufs-consegnare-un-video-instagram-youtube-tv-cinema/).

## Come chiederli

Nel brief, insieme a destinazioni e versioni: così entrano nel preventivo come voce a parte e so fin dall'inizio cosa tenere separato. Cosa scrivere è nella [guida al brief per il sound design](/guide/brief-sound-design-spot-video-cosa-scrivere/).

E se il lavoro è già chiuso? Io conservo sempre il progetto, quindi gli stem si possono ricavare anche in seguito, e posso rimettere mano al mix. Dopo diversi anni qualche plugin potrebbe non essere più compatibile: se pensi che il video avrà altre versioni, conviene farseli consegnare subito e archiviarli insieme al master e al montaggio finale.

Hai un video in partenza? [Scrivimi](/contatti/) destinazioni e versioni e ti dico quali stem servono.

## Fonti

<ul class="fonti">
<li>MovieLabs, Ontology for Media Creation, parte Audio: definizioni di stem e printmaster, licenza CC BY 4.0 (mc.movielabs.com)</li>
<li>Netflix, Sound Mix Specifications and Best Practices, stem e M&amp;E (partnerhelp.netflixstudios.com)</li>
<li>AES5, frequenze di campionamento raccomandate per l'audio digitale professionale (aes.org)</li>
</ul>

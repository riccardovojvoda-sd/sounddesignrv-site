---
titolo: "Synchroniser le son de l'enregistreur avec les clips dans DaVinci Resolve, Premiere Pro, Final Cut Pro et Avid, sans perdre les noms des fichiers"
parola_evidenziata: "Synchroniser le son"
titolo_seo: "Synchroniser le son de l'enregistreur avec les clips vidéo | Riccardo Vojvoda"
descrizione_seo: "Comment synchroniser le son de l'enregistreur dans DaVinci Resolve, Premiere Pro, Final Cut Pro et Avid, en gardant les noms des fichiers jusqu'à l'AAF."
date: 2027-01-19
copertina: sincronizzare-audio-timeline-premiere.jpg
copertinaAlt: "Timeline de Premiere Pro en gros plan, avec les clips vidéo en haut et les formes d'onde audio alignées dessous"
copertinaCredito: "Photo : Peter Stumpf, Unsplash"
chiave: articolo-s57
categoria: Presa diretta
per_chi: ["montatore", "regista-produzione"]
argomento: ["presa-diretta", "consegna-materiali"]
tags: ["approfondimenti_fr", "synchronisation audio", "DaVinci Resolve", "Premiere Pro", "Final Cut Pro", "Avid Media Composer", "son direct", "poly wav", "AAF", "monteur"]
domande_faq:
  - d: "Comment synchroniser le son d'un enregistreur externe dans DaVinci Resolve ?"
    r: "Dans la page Media, clic droit sur le chutier avec l'audio et la vidéo, puis Auto Sync Audio, avec Timecode ou Waveform dans Synchronize Using. Retain embedded audio garde aussi le son de la caméra sur une piste à part."
  - d: "Comment voir le nom du fichier audio d'origine après la synchronisation dans Resolve ?"
    r: "Dans le Media Pool en vue liste, colonne Synced Audio. Sur la timeline, activez View > Show File Names et View > Overlay Synced Audio File Names. Dans l'AAF du preset Pro Tools, les fichiers audio prennent le nom du fichier synchronisé."
  - d: "Dans Premiere Pro, vaut-il mieux Merge Clips ou Synchronize ?"
    r: "Merge Clips synchronise par In Point, Out Point, Timecode ou Clip Marker, et le clip fusionné prend le nom du clip vidéo. Pour la forme d'onde, utilisez Clip > Synchronize dans la séquence, avec l'option Audio : chaque clip audio reste le fichier de l'enregistreur avec son nom."
  - d: "Final Cut Pro garde-t-il les noms des micros de l'enregistreur ?"
    r: "Oui, si \"Assign iXML track names if available\" est activé dans Settings, Import : les noms des canaux écrits par l'enregistreur deviennent des sous-rôles. La synchronisation se fait avec Clip > Synchronize Clips, et l'AAF s'obtient avec X2Pro."
  - d: "Comment synchroniser le son direct dans Avid Media Composer ?"
    r: "Sélectionnez dans le chutier les clips vidéo et audio et choisissez Clip > AutoSync, avec Source Timecode, Inpoints ou Waveform Analysis. Le sous-clip prend l'extension .sync.1, et la colonne Source File affiche le nom d'origine du fichier audio."
---
L'enregistreur du son direct écrit un fichier par prise, souvent un poly WAV avec un canal par micro. Si son nom arrive intact jusqu'à l'AAF, la personne chargée de la postproduction son retrouve en quelques secondes la prise et ses variantes. Voici comment le synchroniser avec les clips vidéo, logiciel par logiciel.

<div class="riquadro">

**La réponse en bref.** Dans les quatre logiciels, on synchronise avec la méthode la plus pratique entre timecode, clap et forme d'onde, et on règle un canal mono par micro. DaVinci Resolve utilise Auto Sync Audio, Premiere Pro Merge Clips ou Synchronize, Final Cut Pro Synchronize Clips, Avid Media Composer AutoSync. Avant l'AAF final, un essai sur 2 ou 3 clips montre si les clips audio portent encore le nom du fichier de l'enregistreur.

</div>

Comment choisir entre timecode, clap et forme d'onde : voir le [guide sur le timecode, le clap et la synchro](/fr/guides/timecode-clap-synchro-audio-et-video-du-plateau-a-la-post/). Comment nommer les prises et que livrer au monteur : voir le [guide sur les prises audio](/fr/guides/organiser-prises-audio-du-plateau-au-montage-que-livrer-au-monteur/).

## Avant de synchroniser, dans chaque logiciel

- **Les fichiers tels qu'ils sortent de l'enregistreur.** Take-001, Take-002 et ainsi de suite font le lien avec le [rapport son](/fr/guides/rapport-son-tournage-ce-quil-contient/).
- **Un canal mono par micro**, chacun sur sa piste.
- **La méthode la plus pratique** entre timecode, forme d'onde du son caméra et coup de clap.
- **Les pistes** avec les mêmes noms que lorsqu'elles sont arrivées au montage.

## DaVinci Resolve

Étapes tirées du manuel de DaVinci Resolve 21, page Media.

1. Clic droit sur les clips audio, Clip Attributes, onglet Audio : format Mono pour chaque canal, pour que chaque micro ait sa piste.
2. Clic droit sur le chutier avec l'audio et la vidéo (ou sur plusieurs chutiers sélectionnés), Auto Sync Audio. Dans Synchronize Using, choisissez Timecode ou Waveform.
3. Pour un clap sans timecode ni son caméra : In, Out ou Marker sur le coup, dans les deux clips. Synchronisez une paire à la fois, avec clic droit, Audio Sync > Auto Sync Audio.
4. Retain embedded audio garde le son de la caméra sur une piste à part. Avec Retain Video Metadata désactivé, le clip vidéo reprend la scène et la prise du fichier audio. Puis Sync.

Où lire le nom du fichier de l'enregistreur :

- dans le Media Pool en vue liste, colonne Synced Audio ;
- avec un clic droit sur le clip vidéo, Audio Sync > Reveal synced audio in Media Pool ;
- sur la timeline, avec View > Show File Names puis View > Overlay Synced Audio File Names.

Dans l'AAF exporté avec le preset Pro Tools de la page Deliver, les fichiers audio prennent le nom et le timecode du fichier synchronisé, et chaque piste porte le nom que vous lui avez donné.

## Premiere Pro

1. Dans le panneau Projet, clic droit sur le poly WAV, Modify > Audio Channels : format Mono, un clip par canal.
2. Avec timecode ou clap marqué : sélectionnez la vidéo et l'audio dans le panneau Projet et choisissez Clip > Merge Clips. Le point de synchronisation peut être In Point, Out Point, Timecode ou Clip Marker ; Remove Audio from AV Clip retire le son de la caméra. Le clip fusionné prend le nom du clip vidéo et ne peut plus être resynchronisé.
3. Avec la forme d'onde : Merge Clips ne l'utilise pas. Placez la vidéo et l'audio dans une séquence, sélectionnez-les, choisissez Clip > Synchronize avec l'option Audio, puis Clip > Link pour les garder ensemble.

Avec Synchronize, chaque clip audio de la séquence reste le fichier de l'enregistreur, avec son nom. Les clips fusionnés doivent être aplatis avant l'export (voir le guide sur l'AAF plus bas).

## Final Cut Pro

1. Avant d'importer : Final Cut Pro > Settings (Commande-virgule), Import, section Audio Roles, cochez "Assign iXML track names if available". Les noms des canaux écrits par l'enregistreur deviennent des sous-rôles, chacun sur son canal.
2. Dans le navigateur, sélectionnez la vidéo et l'audio et choisissez Clip > Synchronize Clips (Option-Commande-G). "Use audio for synchronization" utilise la forme d'onde ; "Disable audio components on AV clips" coupe le son de la caméra. Avec les réglages personnalisés, choisissez Timecode ou First Marker on the Clip.
3. En décochant "Hide original clips", les fichiers d'origine restent visibles dans le navigateur.
4. Avec le clip dans la timeline, dans l'Audio inspector, section Audio Configuration, menu Channels : Mono, pour que chaque micro soit un composant à part.

Clip > Open Clip montre le contenu du clip synchronisé. L'AAF s'obtient avec X2Pro, qui transforme les rôles en groupes de pistes.

## Avid Media Composer

1. Liez (link) ou importez directement les poly WAV : la colonne Source File du chutier affiche alors le nom d'origine du fichier, extension comprise. Gardez-la visible à côté du nom du clip.
2. Sélectionnez dans le chutier les clips vidéo et audio et choisissez Clip > AutoSync. Dans la fenêtre Sync Selection : Source Timecode s'il y a un timecode commun, Inpoints si le coup de clap est marqué sur les deux, Waveform Analysis (à partir de Media Composer 8.10) pour la forme d'onde.
3. Le sous-clip synchronisé prend l'extension .sync.1, .sync.2 et ainsi de suite.

## L'essai sur 2 ou 3 clips

Quand le montage est en cours, je demande au monteur un AAF de test avec 2 ou 3 clips, avant l'export final. Je vérifie que :

- il y a un canal mono par micro ;
- les clips audio portent le nom du fichier de l'enregistreur ;
- les pistes ont les mêmes noms que lorsqu'elles sont arrivées au montage ;
- il y a au moins 5 secondes de poignées avant et après chaque clip.

Les options de l'export final sont dans le [guide sur l'export de l'AAF](/fr/guides/comment-exporter-aaf-premiere-resolve-avid-final-cut/).

## Le message à copier pour le monteur

<div class="riquadro">

Bonjour, pour la synchronisation, utilisez la méthode la plus pratique pour vous entre timecode, clap et forme d'onde. Je vous demande un canal mono par micro et de laisser aux clips audio le nom du fichier de l'enregistreur (Take-001, Take-002...), avec les pistes nommées comme elles vous arrivent. Quand vous aurez 2 ou 3 clips montés, pouvez-vous m'envoyer un AAF de test avec au moins 5 secondes de poignées ? Je le vérifie et je vous confirme les options pour le final. Merci !

</div>

Vous allez synchroniser vos rushes et voulez tester l'AAF avant de commencer ? [Écrivez-moi](/fr/contact/).

## Sources

<ul class="fonti">
<li>Blackmagic Design, DaVinci Resolve 21 Reference Manual, Syncing Audio and Video et preset Pro Tools (blackmagicdesign.com)</li>
<li>Adobe, guide de Premiere, Merge Clips, Synchronize et Modify Audio Channels (helpx.adobe.com)</li>
<li>Apple, Final Cut Pro User Guide, Sync audio and video (support.apple.com)</li>
<li>Apple, Final Cut Pro User Guide, rôles audio issus de l'iXML et configuration des canaux (support.apple.com)</li>
<li>Avid, New in Media Composer v8.10, AutoSync avec Waveform Analysis (resources.avid.com)</li>
<li>Avid, File-based Workflows Guide, colonne Source File (resources.avid.com)</li>
</ul>

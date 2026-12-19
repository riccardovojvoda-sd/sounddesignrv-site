---
titolo: "Du plateau au montage : comment organiser les prises audio et que livrer au monteur"
parola_evidenziata: "organiser les prises audio"
titolo_seo: "Organiser les prises audio sur le plateau et les livrer au monteur | Riccardo Vojvoda"
descrizione_seo: "Comment nommer les prises audio sur le plateau, quoi écrire dans le rapport son et que livrer au monteur : poly WAV ou pistes mono, poignées, AAF de test."
date: 2027-01-05
copertina: take-audio-timeline-resolve.jpg
copertinaAlt: "Timeline de DaVinci Resolve avec les clips vidéo en bleu, l'audio d'origine de la caméra et, dessous, une piste verte pour chaque micro du son direct"
chiave: articolo-s59
categoria: Presa diretta
per_chi: ["montatore", "regista-produzione"]
argomento: ["presa-diretta", "consegna-materiali"]
tags: ["approfondimenti_fr", "prises audio", "son direct", "rapport son", "poly wav", "métadonnées audio", "monteur", "AAF", "poignées", "post-production audio"]
domande_faq:
  - d: "Comment nommer les prises audio sur le plateau ?"
    r: "Avec un nom de base et un numéro qui augmente à chaque enregistrement, dans l'ordre chronologique. La scène, les micros et les autres notes vont dans le rapport son, ou dans les métadonnées si une personne est dédiée au mixeur."
  - d: "Comment relier la prise audio à la prise vidéo ?"
    r: "Avec le clap lu à voix haute, avec une colonne du rapport son qui indique le numéro du clip vidéo, ou avec un timecode commun entre la caméra et l'enregistreur. En utiliser au moins deux met à l'abri."
  - d: "Le monteur doit-il garder toutes les pistes des micros ?"
    r: "Oui, une piste mono par micro. Au montage des dialogues, on choisit le meilleur micro pour chaque réplique. Pendant le montage vidéo, on peut écouter seulement la perche ou le mix et couper les pistes des micros-cravates, par commodité."
  - d: "Combien de secondes de poignées faut-il ?"
    r: "Au moins 5 secondes avant et après chaque clip. Elles servent pour les fondus et pour récupérer le son d'ambiance de la scène."
  - d: "Pourquoi faire un AAF de test avant la livraison ?"
    r: "Parce que sur 2 ou 3 clips on contrôle en quelques minutes les pistes, les noms et les poignées, et on choisit les bonnes options pour l'export final."
---
Une prise audio vaut autant qu'elle est facile à retrouver. Entre le plateau et le mix, il se passe des semaines, parfois des mois, et la personne qui ouvre le dossier n'était souvent pas sur le plateau. Quelques habitudes, décidées avant le premier clap, suffisent pour que chaque réplique retrouve sa place en quelques secondes.

<div class="riquadro">

**La réponse en bref.** Laissez les prises dans l'ordre chronologique avec une numérotation croissante, remplissez un rapport son qui indique aussi le numéro de la prise vidéo si possible, livrez au monteur le poly WAV ou un canal mono par micro et demandez que les noms des fichiers restent les mêmes jusqu'à l'AAF. Avant de vous lancer dans tout le travail, faites un AAF de test sur un montage de 2 ou 3 clips.

</div>

## Seul sur le plateau : ordre chronologique et numéros croissants

Quand je suis seul, avec le micro sur la perche et l'enregistreur en bandoulière, je garde le système le plus simple possible :

- un nom de base pour le projet ou pour la journée ;
- un numéro qui augmente à chaque enregistrement ;
- les prises dans l'ordre chronologique, de la première à la dernière ;
- les informations sur la scène, les micros, les personnages et l'action dans le rapport son.

Les métadonnées, c'est-à-dire les informations écrites dans le fichier audio (scène, prise, notes, nom de la piste), demandent du temps. Sur un MixPre, on peut brancher un clavier externe et les écrire rapidement, mais quand je suis seul j'ai besoin de mes mains pour la perche, et les pauses ne laissent pas toujours le temps de les remplir. Si la production les demande, je les complète dans un second temps.

## À plusieurs : des métadonnées complètes

Sur un plateau plus structuré, les tâches se répartissent. Le perchman suit les acteurs avec la perche et pose les micros HF ; l'ingénieur du son reste au mixeur, contrôle les niveaux et veille sur l'enregistrement.

La personne au mixeur a les mains libres pour écrire scène, prise et notes pendant le tournage. Dans ce cas, remplir les métadonnées est un signe de professionnalisme, et cela se remarque en post : le monteur cherche « scène 12 » et trouve tout. Comment faire sur chaque enregistreur, je l'explique dans le prochain guide, celui sur les métadonnées.

## Le rapport son, avec le numéro de la prise vidéo

Le rapport son est le document qui ramène à une prise de la façon la plus simple. Ce qu'il faut y écrire, colonne par colonne, est dans le [guide sur le rapport son](/fr/guides/rapport-son-tournage-ce-quil-contient/). Si possible, il est utile d'avoir une colonne de plus : **le numéro de la prise vidéo correspondante**.

L'audio et la vidéo ont des numérotations différentes : l'enregistreur compte ses enregistrements, la caméra ses clips. Pour les relier, il y a trois solutions, que l'on peut utiliser ensemble :

- **Le clap lu à voix haute.** La scène et la prise sont enregistrées dans la caméra et dans l'enregistreur, et elles y restent pour toujours.
- **La colonne dans le rapport.** À côté de la prise audio, on écrit le nom ou le numéro du clip vidéo. Avec deux caméras, deux colonnes.
- **Le timecode commun.** Si la caméra et l'enregistreur partagent la même horloge, le logiciel les associe tout seul. J'en parle dans le [guide sur le timecode et le clap](/fr/guides/timecode-clap-synchro-audio-et-video-du-plateau-a-la-post/).

Pour remplir cette colonne pendant le tournage, il faut un assistant qui s'occupe aussi du clap : quelqu'un qui reste près de la caméra, lit le numéro du clip et l'écrit tout de suite. Cela vaut la peine de le décider avec la production avant le tournage.

## Que livrer au monteur

- **Un poly WAV par clip.** Il contient tous les micros enregistrés dans un fichier multicanal.
- **Un canal mono par micro.** Perche, micro HF 1, micro HF 2 : chacun sur sa piste.
- **Les noms d'origine des fichiers.** Les mêmes de l'enregistreur à la timeline, et de la timeline à l'AAF.
- **Le rapport son en PDF**, dans le même dossier que l'audio, ou partagé dans le cloud : j'utilise Google Sheets.
- **Toutes les prises du son direct**, alternatives comprises : souvent, le mot propre que je cherche est dans une prise écartée.

Quand le montage est terminé, le matériel me revient avec l'AAF : les clips montés, une piste mono par micro, avec au moins 5 secondes de poignées (l'audio en plus avant et après la coupe). La liste complète est dans le guide [que livrer au sound designer](/fr/guides/que-livrer-au-sound-designer-export-video-aaf-son-direct/).

Si les noms et le rapport sont en ordre, retrouver une alternative de la même scène me prend peu de temps : je lis le nom du clip dans l'AAF, je cherche la ligne dans le rapport et j'ouvre les prises voisines.

## L'AAF de test sur 2 ou 3 clips

Avant que le montage soit bien avancé, je demande au monteur un AAF de test, seulement 2 ou 3 clips. En quelques minutes, nous vérifions ensemble :

1. si les pistes arrivent séparées, une par micro ;
2. si les noms des fichiers sont ceux du plateau ;
3. si les poignées sont là ;
4. quelles options utiliser pour l'export final.

Si je travaille avec le monteur pour la première fois, le test est encore plus utile : chacun a ses habitudes, moi compris, et nous nous mettons ainsi d'accord quand il est facile de changer. Les options de chaque logiciel sont dans le guide [comment exporter l'AAF](/fr/guides/comment-exporter-aaf-premiere-resolve-avid-final-cut/).

## Le message à copier et à envoyer au monteur

Un monteur expérimenté sait déjà quoi faire, et s'il lui manque une information, il lui suffit de m'écrire. Pour partir sur les mêmes bases, ce message suffit :

<div class="riquadro">

Bonjour, je t'envoie le son direct avec le rapport son en PDF. Chaque micro est sur un canal mono séparé et tu trouveras dans le rapport la prise vidéo correspondante. Je te demande de garder les noms d'origine des fichiers et toutes les pistes des micros dans le montage. Quand tu auras 2 ou 3 clips montés, peux-tu m'envoyer un AAF de test, avec 5 secondes de poignées ? Je le contrôle et je te confirme les options pour l'export final. Si tu as des questions, écris-moi. Merci !

</div>

## En résumé

- Sur le plateau : ordre chronologique et numéros croissants.
- Dans le rapport : micros, scène, notes et, si possible, numéro de la prise vidéo.
- Au monteur : canaux mono, noms d'origine, toutes les prises.
- Avant l'export final : un AAF de test sur 2 ou 3 clips.

Vous préparez un tournage et vous voulez décider ensemble comment organiser l'audio ? [Écrivez-moi](/fr/contact/) : un appel avant le tournage et tout est réglé.

## Sources

<ul class="fonti">
<li>Regione Lazio, profils professionnels du cinéma et de l'audiovisuel (ingénieur du son tournage, perchman), DGR 795 du 31/10/2008, annexe 6</li>
<li>Sound Devices, MixPre II Series User Guide v8.00</li>
</ul>

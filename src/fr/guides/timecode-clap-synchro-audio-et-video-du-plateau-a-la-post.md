---
titolo: "Timecode, clap et synchro : audio et vidéo alignés du plateau à la post"
parola_evidenziata: "Timecode, clap et synchro"
titolo_seo: "Timecode, clap et synchro : aligner l'audio et la vidéo du plateau à la post | Riccardo Vojvoda"
descrizione_seo: "Comment synchroniser l'audio d'un enregistreur externe avec la vidéo : clap, audio dans la caméra ou timecode, les trois phases de la post et ce qu'il faut du montage pour la post-production audio."
date: 2026-12-22
copertina: timecode-ciak-sincrono-set.jpg
copertinaAlt: "Dans l'escalier d'un bâtiment historique, l'ingénieur du son casque sur les oreilles tient la perche avec le micro pendant qu'un collègue lit un clap jaune ; à gauche, un homme en doudoune pointe vers le haut"
copertinaCredito: "Photo de Riccardo Vojvoda"
chiave: articolo-s25
categoria: Presa diretta
per_chi: ["montatore", "regista-produzione"]
argomento: ["presa-diretta"]
tags: ["approfondimenti_fr", "timecode", "clap", "synchro", "synchronisation audio vidéo", "son direct", "enregistreur externe", "DaVinci Resolve", "Premiere Pro", "AAF", "post-production audio"]
domande_faq:
  - d: "Comment synchroniser l'audio d'un enregistreur externe avec la vidéo ?"
    r: "On compare la forme d'onde de l'audio enregistré par la caméra avec celle de l'enregistreur, ou on utilise le timecode si les machines le partagent. DaVinci Resolve (Auto Sync Audio) et Premiere Pro (Merge Clips) le font automatiquement. S'il n'y a pas d'audio dans la caméra, on aligne à la main sur le coup du clap."
  - d: "Faut-il du timecode pour synchroniser l'audio et la vidéo ?"
    r: "Un clap ou un audio de référence dans la caméra suffit, et les logiciels synchronisent sur la forme d'onde. Le timecode rend le travail plus rapide et plus précis, et il vaut la peine avec plusieurs caméras ou des prises longues."
  - d: "Le clap sert-il encore s'il y a du timecode ?"
    r: "Oui. Il donne une référence de synchro visible et audible, et il porte la scène, le plan et la prise écrits dessus, que le monteur lit d'un coup d'œil. Si on ne peut pas le frapper au début, on le frappe à la fin, la tête en bas."
  - d: "Qui doit synchroniser l'audio avec la vidéo ?"
    r: "La personne qui s'occupe de la vidéo, le monteur ou un assistant, avant de monter. L'ordre est : synchronisation de tous les fichiers audio sous les clips, montage vidéo, post-production audio."
  - d: "Que doit contenir l'AAF pour la post-production audio ?"
    r: "Toutes les pistes de l'enregistreur sous chaque clip, même celles qui ne sont pas utilisées au montage, avec les noms d'origine des fichiers. Ainsi, la personne qui fait l'audio choisit le meilleur micro et retrouve les alternatives dans le rapport son."
---
Quand l'audio et la vidéo sont enregistrés sur des machines différentes, un enregistreur et une caméra, il faut les remettre ensemble au montage : c'est la synchronisation. Un clap, l'audio de la caméra ou le timecode la rendent presque automatique. Toutes les pistes du son direct sous les clips, avec les noms d'origine des fichiers, permettent ensuite à la personne qui fait la post-production audio de retrouver chaque micro et chaque prise.

<div class="riquadro">

**La réponse en bref.** Sur le plateau, un clap bien visible ou un audio de référence dans la caméra suffit : DaVinci Resolve et Premiere Pro, par exemple, synchronisent en comparant les formes d'onde. Le timecode partagé entre l'enregistreur et les caméras rend tout plus rapide et plus précis. En post, l'ordre est fixe : d'abord on synchronise tous les fichiers audio sous les clips, avec leurs noms d'origine, puis on monte la vidéo, puis on fait la post-production audio.

</div>

Ce que fait l'ingénieur du son sur le plateau est dans le [guide sur le son direct en fiction](/fr/guides/son-direct-fiction-ce-que-fait-l-ingenieur-du-son-sur-le-plateau/). Ici, je parle du passage entre le plateau et le montage, pour celles et ceux qui tournent seuls avec un enregistreur externe et pour celles et ceux qui montent.

## Deux habitudes qui me font démarrer tout de suite

- **Toutes les pistes sous le clip.** Chaque prise du son direct a plusieurs fichiers : la perche, les micros HF, parfois un mix. S'ils sont tous sous le clip vidéo, ils me parviennent déjà prêts dans l'AAF et je peux travailler sur la perche et les lavaliers sans problème.
- **Les noms d'origine des fichiers.** Le nom du fichier de l'enregistreur renvoie au [rapport son](/fr/guides/rapport-son-tournage-ce-quil-contient/). S'il reste tel quel, depuis le montage je retrouve en quelques secondes la prise, les alternatives et les notes de l'ingénieur du son.

Avec ces deux attentions, le montage et le son direct parlent la même langue, et le temps de la post va tout entier au son.

## Les trois phases de la post, dans cet ordre

1. **Synchronisation.** Tous les fichiers audio disponibles sous chaque clip vidéo, avec leurs noms d'origine. C'est la personne qui travaille sur la vidéo, monteur ou assistant, qui s'en charge, avant de monter.
2. **Montage vidéo.**
3. **Post-production audio.** Je repars de l'AAF avec les clips déjà alignés et je retrouve les alternatives grâce aux noms et au rapport son (rapport de montage).

Avec la première phase terminée, la troisième démarre tout de suite et le budget va là où ça s'entend. C'est pourquoi, quand je commence un travail, j'en parle avec la personne qui monte dès le premier jour.

## Sur le plateau : le minimum qui suffit

Tous les outils conviennent : générateurs de timecode, clap électronique, clap classique. Pour un vidéaste avec un hybride et un enregistreur externe, deux choses suffisent :

- un clap, bien frappé ;
- l'audio de la caméra allumé, avec son micro ou, mieux, avec une sortie de l'enregistreur reliée à l'entrée audio de la caméra, par câble ou sans fil.

Avec ces deux choses, les logiciels de montage comparent la forme d'onde de la caméra avec celle de l'enregistreur et alignent tout seuls. Le clap donne un coup net dans l'audio et une image précise dans la vidéo. Il porte aussi la scène, le plan et la prise écrits dessus, que le monteur lit d'un coup d'œil : c'est pourquoi il sert même quand il y a du timecode. On le frappe dans le champ, lisible, d'un coup sec. Si ce n'est pas possible au début, on le frappe à la fin, la tête en bas, pour que le monteur comprenne que la référence est en fin de prise.

## Le timecode : quand il vaut la peine

Le timecode écrit la même heure, image par image, dans chaque fichier : enregistreur et caméras. Avec un générateur sur chaque machine (Tentacle, Deity, Ambient), alignés entre eux en début de journée (jam sync), la synchronisation en post est presque immédiate et fonctionne même quand l'audio de la caméra est inutilisable.

- Les horloges internes des caméras ont tendance à dériver au fil de la journée. Les générateurs dédiés annoncent moins d'une image d'écart en 24 heures.
- Les générateurs se règlent sur la même cadence d'images que la caméra.
- Après la pause déjeuner ou un changement de batterie, il vaut mieux vérifier que toutes les machines affichent la même heure.

Avec plusieurs caméras ou des prises longues, le timecode est vite rentabilisé. Sur un petit travail, un peu d'attention et un clap suffisent.

## Fréquence d'échantillonnage et cadence d'images

Sauf demande particulière, j'enregistre en 48 kHz et 24 bits, le standard de l'audio pour la vidéo, demandé aussi par les spécifications de Netflix pour le son direct. La cadence d'images est décidée par le service vidéo : en Europe, en général 25 ou 50 images par seconde, ou des multiples pour les ralentis ; aux États-Unis 30 (29,97). En tant qu'ingénieur du son, je m'occupe des questions techniques de l'audio, et je demande la cadence d'images seulement pour régler le timecode.

## En post : qui synchronise et comment

La synchronisation est faite par le monteur, ou par la personne qui le remplace, avant de monter. Dans DaVinci Resolve, dans la page Media, on sélectionne les clips et, avec le clic droit, on choisit Auto Sync Audio, d'après la forme d'onde ou le timecode : la variante Append Tracks ajoute les pistes de l'enregistreur et garde aussi l'audio de la caméra. Dans Premiere Pro, on utilise Merge Clips, toujours par forme d'onde ou par timecode.

Ce dont j'ai besoin du montage :

- toutes les pistes de l'enregistreur sous chaque clip, même celles qu'on n'écoute pas au montage ;
- les noms d'origine des fichiers audio ;
- l'AAF exporté comme je l'explique dans le [guide sur l'export de l'AAF](/fr/guides/comment-exporter-aaf-premiere-resolve-avid-final-cut/).

Vous préparez un tournage avec l'audio séparé, ou vous avez un montage prêt pour la post audio ? [Écrivez-moi](/fr/contact/).

## Sources

<ul class="fonti">
<li>Blackmagic Design, manuel de DaVinci Resolve, Auto Sync Audio (blackmagicdesign.com)</li>
<li>Adobe, guide de Premiere Pro, synchroniser l'audio et la vidéo avec Merge Clips (helpx.adobe.com)</li>
<li>Tentacle Sync, fiche du générateur de timecode Sync E (tentaclesync.com)</li>
<li>Netflix, Live Action Production Sound Best Practices (backlothelp.netflix.com)</li>
<li>RØDE, What is timecode and why do you need it (rode.com)</li>
</ul>

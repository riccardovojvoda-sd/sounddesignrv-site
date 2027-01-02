---
titolo: "Podcast vidéo : régie et audio dans une seule machine ou séparés ? RØDECaster Video et ATEM Mini Pro ISO comparés"
parola_evidenziata: "une seule machine ou séparés ?"
titolo_seo: "Podcast vidéo : RØDECaster Video ou ATEM Mini Pro ISO ? | Riccardo Vojvoda"
descrizione_seo: "Podcast vidéo avec plusieurs caméras et plusieurs voix : quand le RØDECaster Video suffit et quand séparer audio et régie avec RØDECaster Pro II et ATEM Mini Pro ISO. Branchements, pistes, invités à distance."
date: 2027-02-16
copertina: podcast-video-due-persone-microfoni-camera.jpg
copertinaAlt: "Deux personnes au casque sourient autour d'une table ronde devant deux micros, avec une caméra au premier plan à droite"
copertinaCredito: "Image générée par IA (FLUX.2)"
chiave: articolo-s58
categoria: Son direct
per_chi: ["regista-produzione", "agenzia"]
argomento: ["presa-diretta", "voce"]
tags: ["approfondimenti_fr", "podcast vidéo", "vidéo podcast", "RØDECaster Video", "RØDECaster Pro II", "ATEM Mini Pro ISO", "régie multicaméra", "multipiste", "mix-minus", "DaVinci Resolve", "micros"]
domande_faq:
  - d: "RØDECaster Video ou ATEM Mini Pro ISO pour un podcast vidéo ?"
    r: "Avec trois ou quatre micros filaires et un ingénieur du son sur place, mieux vaut séparer : RØDECaster Pro II pour l'audio et ATEM Mini Pro ISO pour la vidéo. Avec une ou deux voix et une seule personne en régie, le RØDECaster Video simplifie le travail, car il réunit l'audio et la régie dans une machine."
  - d: "Combien de micros peut-on brancher sur le RØDECaster Video ?"
    r: "Il a deux entrées XLR. Les autres voix peuvent venir de deux émetteurs sans fil RØDE, de micros USB de la même marque ou d'un RØDECaster Pro II branché en USB. Avec quatre micros filaires, il ne suffit pas à lui seul."
  - d: "Comment brancher une table de mixage sur l'ATEM Mini Pro ISO ?"
    r: "La sortie gauche de la table va dans l'entrée 1 de l'ATEM et la droite dans l'entrée 2, toutes deux réglées sur ligne. Chaque entrée est stéréo : un seul câble en Y, de deux jacks mono 6,3 mm vers un mini-jack stéréo, suffit aussi."
  - d: "Faut-il enregistrer chaque voix d'un podcast vidéo sur une piste séparée ?"
    r: "Oui. Avec une piste par voix, on corrige une personne en post sans toucher aux autres. Avec peu d'expérience de l'égaliseur et du compresseur, mieux vaut enregistrer les voix sans traitement, car une mauvaise compression reste dans le fichier."
  - d: "Comment enregistrer un invité à distance dans un podcast vidéo ?"
    r: "L'invité doit entendre tout le monde sauf lui-même, avec la fonction mix-minus du RØDECaster sur le canal USB de l'ordinateur utilisé pour l'appel. Pour l'enregistrer, on peut utiliser Riverside, qui enregistre chaque participant sur une piste séparée, ou OBS avec VDO.Ninja, qui sont gratuits."
---

Un podcast vidéo avec trois caméras et quatre voix peut s'enregistrer de deux façons : avec une table de mixage pour les voix et une régie pour les images, ou avec une seule machine qui fait tout. Le choix dépend du nombre de personnes qui parlent et de qui se trouve aux commandes.

<div class="riquadro">

**La réponse en bref.** Avec trois ou quatre micros filaires et un ingénieur du son sur place, mieux vaut séparer : RØDECaster Pro II pour l'audio, ATEM Mini Pro ISO pour la vidéo. Avec une ou deux voix et une seule personne en régie, le RØDECaster Video simplifie le travail : il a deux entrées XLR, quatre HDMI, un seul disque pour tous les fichiers et peut changer de caméra tout seul selon la personne qui parle. Dans les deux cas, chaque voix doit être enregistrée sur sa piste : sans traitement, si vous avez peu d'expérience de l'égaliseur et du compresseur.

</div>

Pour les podcasts d'entreprise que nous préparons avec <a href="https://cromostudio.it/" target="_blank" rel="noopener">CROMO</a>, la société de production vidéo et cinéma avec laquelle je collabore, nous avons choisi les deux machines séparées.

## Combien de micros peut-on brancher

- **ATEM Mini Pro ISO.** Il a quatre entrées HDMI pour les caméras et deux entrées audio mini-jack. Un micro de studio avec câble XLR demande une table de mixage ou un préampli entre les deux.
- **RØDECaster Pro II.** Il a quatre entrées XLR avec alimentation pour les micros à condensateur, et quatre sorties casque à volume indépendant.
- **RØDECaster Video.** Il a deux entrées XLR et deux sorties casque. Les autres voix peuvent venir de deux émetteurs sans fil RØDE, de micros USB de la même marque ou d'un RØDECaster Pro II branché en USB. Avec quatre micros filaires, il ne suffit pas à lui seul.

## Deux machines : comment les brancher

J'ai utilisé deux câbles : la sortie gauche de la table de mixage dans l'entrée 1 de l'ATEM, la droite dans l'entrée 2. Avec le RØDECaster, on part des deux sorties ligne, de la même façon. Chaque entrée de l'ATEM est stéréo : un seul câble en Y suffit donc aussi, de deux jacks mono 6,3 mm vers un mini-jack stéréo, et la deuxième entrée reste libre. Ensuite, quatre contrôles.

1. **Entrée sur ligne.** Dans les réglages audio de l'ATEM, on choisit « ligne » au lieu de « micro », pour chaque entrée utilisée. Avec deux câbles, dans le mixeur de l'ATEM, l'entrée 1 va à gauche et la 2 à droite. Vérifiez au casque que les deux côtés sont présents : s'il en manque un, l'option « Split Audio » divise l'entrée en deux canaux mono.
2. **Niveau.** J'ai fait ce branchement avec une table analogique : j'envoyais à l'ATEM un mix déjà prêt, autour de -16 LUFS en moyenne.
3. **Volume de sortie.** Les sorties ligne du RØDECaster sont celles des enceintes, et le bouton en façade change leur niveau. Une fois réglé, personne n'y touche plus, et la personne qui suit l'audio écoute au casque.
4. **Synchronisation.** Certaines caméras envoient l'image avec un léger retard et la voix arrive avant. Tapez dans vos mains devant les caméras, regardez le clip et, si besoin, ajoutez du retard dans le mixeur de l'ATEM : il se règle en images.

## Une piste par voix, un mix prêt en direct

J'enregistre chaque voix sur sa piste : en post, je corrige une personne sans toucher aux autres. Le mix, avec les volumes déjà réglés, va à la régie, pour le direct et pour le prémontage.

L'égalisation et la compression peuvent être enregistrées avec la voix ou ajoutées en post. Cela dépend de votre expérience :

- **Si vous avez un peu d'expérience,** enregistrez-les en direct. Quand le résultat est bon, vous gagnez du temps en post, s'il y a une post après le direct.
- **Si vous en avez peu,** enregistrez les voix sans traitement. Une mauvaise compression reste dans le fichier, alors qu'une voix brute se travaille aussi après.

Pour des voix sans traitement, sur le RØDECaster Pro II on active l'enregistrement multipiste, on choisit « pre-fader » et on exclut les effets. Le RØDECaster Video a les mêmes options.

Trois outils aident à garder le volume du mix constant :

- un compresseur sur chaque canal du RØDECaster, qui rapproche les mots faibles des mots forts ;
- le Compellor, toujours dans le RØDECaster Pro II, un compresseur qui travaille sur le mix entier ;
- un plugin comme Playlist Rider de Waves, avec un réglage lent, si l'audio passe par un ordinateur.

Une personne qui suit uniquement l'audio peut aussi le faire à la main, avec les faders.

## Ce qui s'ouvre dans DaVinci Resolve

- **Avec l'ATEM Mini Pro ISO.** Sur le disque, vous trouvez le programme monté en direct, un fichier par caméra, les audios en WAV et un projet DaVinci Resolve avec les coupes déjà dans la timeline. Les pistes de chaque voix sont sur la carte du RØDECaster : il faut les importer et les aligner en prenant comme repère le mix enregistré par l'ATEM. Les étapes sont dans le [guide sur la synchronisation](/fr/guides/synchroniser-son-enregistreur-clips-video-davinci-premiere-final-cut-avid/).
- **Avec le RØDECaster Video.** Vidéo et audio arrivent sur le même disque USB. Avec les options ISO et EDL Export actives, la machine crée un fichier « timeline.otio » que DaVinci Resolve importe comme timeline, avec coupes, scènes et graphismes. Faites un enregistrement d'essai et vérifiez que toutes les pistes audio sont là.

## Si un invité est à distance

L'invité doit entendre tout le monde sauf lui-même, sinon sa voix lui revient en retard dans le casque. Les deux RØDECaster ont une fonction prévue pour cela, le « mix-minus », à activer sur le canal USB de l'ordinateur utilisé pour l'appel.

Pour l'enregistrer, il y a deux solutions. Je ne les ai pas encore essayées sur un vrai épisode : je me base sur la documentation.

- **Riverside.** Il enregistre chaque participant sur une piste séparée. Les formules sont sur la <a href="https://riverside.com/pricing" target="_blank" rel="noopener">page des tarifs</a>.
- **OBS avec VDO.Ninja.** Les deux sont gratuits. OBS seul ne permet pas de connecter des invités : VDO.Ninja crée un lien, l'invité l'ouvre dans son navigateur et apparaît dans OBS comme source. L'audio reçu dépend de la connexion ; il vaut donc mieux enregistrer aussi sur l'ordinateur de l'invité, avec la fonction de VDO.Ninja, et se faire envoyer le fichier.

Pour une qualité plus proche de celle du plateau, on peut expédier un kit à l'invité : micro USB avec prise casque, casque fermé et pied de table.

## Quels casques, et pour qui

- **Ceux qui parlent : semi-ouverts.** Seules les voix passent dans le casque, à volume modéré, et la reprise dans le micro ne gêne pas. Ils sont aussi plus confortables.
- **La personne qui suit l'audio : fermé.** Il isole de la pièce et fait bien entendre les bruits et les distorsions.

## Micros visibles ou hors cadre

Un micro dynamique près de la bouche capte peu la pièce et se voit à l'image. Si vous le voulez hors cadre, il faut l'éloigner et utiliser un micro à condensateur, qui capte aussi l'écho et les bruits. L'image est plus nette et l'invité se sent plus à l'aise, mais la pièce doit être silencieuse et traitée avec des panneaux et des tapis, et les micros coûtent plus cher. Je le conseille quand le budget couvre aussi la pièce. Sinon, le micro visible donne un meilleur son.

Pour le format, le canal et la publication, il y a le guide de CROMO, en anglais : <a href="https://cromostudio.it/business/how-to-create-a-company-podcast" target="_blank" rel="noopener">comment créer un podcast d'entreprise</a>.

Vous préparez un podcast vidéo ? [Écrivez-moi](/fr/contact/) combien de personnes parlent et dans quelle pièce vous enregistrez : je vous dis quelle solution convient et ce qu'il faut pour l'audio.

## Sources

<ul class="fonti">
<li>RØDE, RØDECaster Video User Guide : entrées, audio, enregistrement ISO, EDL Export, changement de caméra automatique</li>
<li>RØDE, RØDECaster Pro II User Guide : sorties, multipiste, Compellor, mix-minus</li>
<li>Blackmagic Design, ATEM Mini Manual : entrées audio, retard, dossier ISO et projet DaVinci Resolve</li>
<li>VDO.Ninja, documentation : enregistrement sur l'ordinateur de l'invité</li>
<li>Riverside, blog : pistes audio séparées</li>
</ul>

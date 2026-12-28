---
titolo: "Audio stems for video: what they are and why to always ask for them"
parola_evidenziata: "Audio stems"
titolo_seo: "Audio stems for video: what they are, which to ask for and how to use them | Riccardo Vojvoda"
descrizione_seo: "What the audio stems of a video are, which ones get delivered (voice, music, effects, M&E), how they are prepared, and how to put them back together with the right gain and limiter. And why to ask for them in the brief."
date: 2027-02-02
copertina: stem-audio-tre-gruppi-colorati.jpg
copertinaAlt: "Three groups of thin rods, teal, orange and red, in a white room seen from above, with one person standing among the rows"
copertinaCredito: "AI-generated image (FLUX.2)"
chiave: articolo-s29
categoria: Deliverables
per_chi: ["agenzia", "regista-produzione"]
argomento: ["consegna-materiali", "mix-loudness"]
tags: ["approfondimenti_en", "audio stems", "stems", "M&E", "audio mix", "audio post-production", "audio deliverables", "commercial", "corporate video", "language versions", "limiter", "true peak", "LUFS"]
domande_faq:
  - d: "What are the audio stems of a video?"
    r: "They are the parts of the final mix on separate files, usually voice, music and effects. They are already mixed, have the same length and start from the same point, so they drop onto the timeline already in sync."
  - d: "What is the difference between stems and the final mix?"
    r: "The final mix is a single file with the whole soundtrack. Stems are the same mix divided by type of sound: they let you change one part, such as the voice or the music, and leave the rest untouched."
  - d: "What is an M&E version?"
    r: "It is the mix without the voice, only music and effects, and it is used to dub drama and documentaries. It keeps the volume dips of the original mix, so the new voice finds its space already there. For commercials, the music and effects stems are used."
  - d: "Do I need a limiter when putting the stems back together?"
    r: "Yes, a true peak limiter on the master, after the sum, with the ceiling at -1 dBTP or at the value required by the delivery specs. When stems are summed, the peaks can go over the maximum and create digital clicks."
  - d: "Can I get the stems after the project has been delivered?"
    r: "Yes, if whoever did the mix has kept the project. After some years the plugins may no longer be compatible, so it is best to ask for stems in the brief and receive them together with the master."
---
Stems are the parts of the final mix delivered on separate files: voice, music, effects. With stems you can change the edit, replace the music or prepare a version in another language starting from sounds that are already mixed. Here you'll find which ones to ask for, how I prepare them and how to put them back together.

<div class="riquadro">

**The short answer.** Stems are the separate tracks of a video's final mix, usually voice, music and effects divided by type, all of the same length and aligned. They let you change the voice or the music, make language versions and create new cuts even months later. For commercials and YouTube content I export them without the final gain and tell you how many dB to add to reach the target LUFS. Whoever puts them back together places a true peak limiter on the master, with the ceiling at -1 dBTP. Ask for them in the brief, so they are included in the quote.

</div>

## Stems, final mix and AAF

- **Final mix**: a single file, the complete soundtrack as the audience hears it.
- **Stems**: the same mix divided by type of sound. For MovieLabs, the technology consortium of the major Hollywood studios, a stem is an already mixed component of the soundtrack: it contains levels, EQ, reverbs and automation.
- **AAF**: it goes in the opposite direction. It is the file the edit uses to pass the original clips to audio, still to be worked on. How to prepare it is in the [guide on what to deliver to your sound designer](/en/insights/what-to-deliver-to-your-sound-designer-aaf-handles-production-sound/).

## Which stems get delivered

When stems are included in the quote, I export one per category. In the music and effects stems I remove the volume dips that made room for the voice: the level stays continuous, and whoever changes the voice decides where to bring the music down.

- **Voice**: voice-over, dialogue, interviews.
- **Music**.
- **Effects and sound design**: everything that is neither voice nor music. Ambiences have their own stem. Foley, whooshes and other effects: one stem per category if they overlap, a single one for all of them if they never do.

For drama and documentaries that need dubbing, there is also the **M&E** (music and effects), which is the mix without the voice. Here the volume dips stay where they were in the original mix: the new voice takes the place of the old one and finds its space already there. For commercials and corporate videos a classic M&E is not made: for another language, the music and effects stems are used.

For work going to streaming platforms, the requirements are already written in the delivery specs. Netflix, for example, asks for dialogue, music and effects stems and a complete M&E.

## What you can do with them after delivery

- **Change the voice-over or the script**: the voice stem is replaced, music and effects stay as approved.
- **Replace the music**: expired license, a new medium to cover, a change of direction. What to check in the license is in the [guide to music for corporate video](/en/insights/music-for-corporate-video-royalty-free-library-custom-licensing-ads/).
- **Make a language version**: the new voice is recorded to the same edit and mixed over the music and effects stems. For drama and documentaries, the starting point is the M&E.
- **Make new cuts**: a 20-second version, a teaser, a version for social media. The stems are loaded into the editing session and you start from there.

## How I prepare them

- **Format**: WAV at 48 kHz, the reference sample rate for professional audio for video (AES5 recommendation), and 24 bit.
- **Same length and same starting point**: even if a stem is silent for the first few seconds. Placed on the timeline from the first frame, they are already in sync.
- **Mix levels**: apart from the dips under the voice, the balance between voice, music and effects is the approved one. Stems should not be normalized one by one, or that balance is lost.
- **Limiter and gain**: the limiter on the master always stays on, for safety. For commercials and YouTube content I remove the final gain and tell you how many dB to add to reach the target LUFS. I mix drama and documentaries in a calibrated studio, already close to the correct level, so there is rarely any gain to add.
- **Clear names**: project, length and content, for example SPOT_30s_STEM_VOICE.wav, SPOT_30s_STEM_MUSIC.wav, SPOT_30s_STEM_FX.wav.

## How to put them back together

The limiter is the last step of the mix and keeps the peaks below a threshold. When I export the stems, though, each file goes through it alone: once summed, the peaks can go over the maximum again and create digital clicks. That is why another limiter is needed at the end, after the sum:

1. Load all the stems from the first frame, with the faders at 0 dB.
2. Make the change (new voice, new music, new cut) and bring music and effects down under the voice where needed.
3. If I gave you a gain value in dB, add it on the master.
4. After the gain, place a true peak limiter with the ceiling at -1 dBTP.
5. Measure the LUFS: if you changed the voice or the music, the gain may need a small adjustment.

If the video goes to TV or to a platform with its own specs, those set the ceiling: the values are in the [guide to LUFS for every destination](/en/insights/what-lufs-to-deliver-a-video-instagram-youtube-tv-cinema/).

## How to ask for them

In the brief, together with destinations and versions: this way they appear in the quote as a separate item and I know from the start what to keep apart. What to write is in the [guide to the sound design brief](/en/insights/sound-design-brief-commercial-video-what-to-include/).

And if the job is already closed? I always keep the project, so stems can be made later too, and I can go back to the mix. After several years some plugins may no longer be compatible: if you think the video will have other versions, it is best to have the stems delivered right away and archive them with the master and the final edit.

Do you have a video coming up? [Send me](/en/contact/) destinations and versions and I'll tell you which stems you need.

## Sources

<ul class="fonti">
<li>MovieLabs, Ontology for Media Creation, Audio part: definitions of stem and printmaster, CC BY 4.0 license (mc.movielabs.com)</li>
<li>Netflix, Sound Mix Specifications and Best Practices, stems and M&amp;E (partnerhelp.netflixstudios.com)</li>
<li>AES5, recommended sampling frequencies for professional digital audio (aes.org)</li>
</ul>

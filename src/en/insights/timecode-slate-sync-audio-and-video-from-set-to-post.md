---
titolo: "Timecode, slate and sync: audio and video aligned from set to post"
parola_evidenziata: "Timecode, slate and sync"
titolo_seo: "Timecode, slate and sync: how to align audio and video from set to post | Riccardo Vojvoda"
descrizione_seo: "How to sync the audio of an external recorder with the video: slate, camera audio or timecode, the three phases of post and what is needed from the edit for audio post-production."
date: 2026-12-22
copertina: timecode-ciak-sincrono-set.jpg
copertinaAlt: "On the staircase of a historic building, the sound mixer wearing headphones holds the boom with the microphone while a colleague reads a yellow slate; on the left a man in a padded jacket points upward"
copertinaCredito: "Photo by Riccardo Vojvoda"
chiave: articolo-s25
categoria: Presa diretta
per_chi: ["montatore", "regista-produzione"]
argomento: ["presa-diretta"]
tags: ["approfondimenti_en", "timecode", "slate", "sync", "audio video sync", "production sound", "external recorder", "DaVinci Resolve", "Premiere Pro", "AAF", "audio post-production"]
domande_faq:
  - d: "How do you sync the audio of an external recorder with the video?"
    r: "You compare the waveform of the audio recorded by the camera with that of the recorder, or you use timecode if the machines share it. DaVinci Resolve (Auto Sync Audio) and Premiere Pro (Merge Clips) do it automatically. If there is no camera audio, you align by hand on the clap of the slate."
  - d: "Do you need timecode to sync audio and video?"
    r: "A slate or a reference audio track in camera is enough, and the software syncs on the waveform. Timecode makes the work faster and more precise, and it pays off with several cameras or long takes."
  - d: "Is the slate still needed if there is timecode?"
    r: "Yes. It gives a visible and audible sync reference, and it carries the scene, shot and take written on it, which the editor reads at a glance. If it is not possible to clap at the start, you clap at the end, upside down."
  - d: "Who should sync the audio with the video?"
    r: "Whoever handles the video, the editor or an assistant, before editing. The order is: syncing all the audio files under the clips, video editing, audio post-production."
  - d: "What should the AAF contain for audio post-production?"
    r: "All the recorder's tracks under each clip, even those not used in the edit, with the original file names. This way whoever does the audio can choose the best microphone and find the alternatives in the sound report."
---
When audio and video are recorded on separate machines, a recorder and a camera, they have to be put back together in the edit: that is synchronization. A slate, camera audio or timecode make it almost automatic. Having all the production sound tracks under the clips, with the original file names, then lets the audio post person find every microphone and every take.

<div class="riquadro">

**The short answer.** On set, a clearly visible slate or a reference audio track in camera is enough: DaVinci Resolve and Premiere Pro, for example, sync by comparing waveforms. Timecode shared between the recorder and the cameras makes everything faster and more precise. In post the order is fixed: first all the audio files are synced under the clips, with their original names, then the video is edited, then the audio post-production is done.

</div>

What the sound mixer does on set is covered in the [guide to location sound in drama](/en/insights/location-sound-drama-what-the-mixer-does-on-set/). Here I cover the handover between set and edit, for those who shoot alone with an external recorder and for those who edit.

## Two habits that let me start right away

- **All the tracks under the clip.** Every take of the production sound has several files: the boom, the radio mics, sometimes a mix. If they are all under the video clip, they reach me ready in the AAF and I can work on boom and lavalier without any trouble.
- **The original file names.** The recorder's file name points to the [sound report](/en/insights/sound-report-location-sound-what-it-contains/). If it stays as it is, from the edit I find the take, the alternatives and the mixer's notes in a few seconds.

With these two habits the edit and the production sound speak the same language, and the time in post goes entirely into the sound.

## The three phases of post, in this order

1. **Synchronization.** All the available audio files under each video clip, with their original names. Whoever works on the video takes care of it, editor or assistant, before editing.
2. **Video editing.**
3. **Audio post-production.** I start from the AAF with the clips already aligned and find the alternatives thanks to the names and the sound report (edit report).

With the first phase complete, the third starts right away and the budget goes where it can be heard. That is why, when I start a job, I talk about it with the editor from day one.

## On set: the minimum that is enough

Every tool works: timecode generators, electronic slate, classic clapper. For a videomaker with a mirrorless camera and an external recorder, two things are enough:

- a slate, clapped properly;
- the camera audio switched on, with its own microphone or, better, with an output from the recorder connected to the camera's audio input, by cable or wireless.

With these two things the editing software compares the camera's waveform with the recorder's and aligns them on its own. The slate gives a sharp clap in the audio and a precise frame in the video. It also carries the scene, shot and take written on it, which the editor reads at a glance: that is why it is needed even when there is timecode. Clap it in frame, legible, with a sharp hit. If it is not possible at the start, clap it at the end, upside down, so that the editor understands the reference is at the tail.

## Timecode: when it is worth it

Timecode writes the same time of day, frame by frame, in every file: recorder and cameras. With a generator on each machine (Tentacle, Deity, Ambient), aligned with one another at the start of the day (jam sync), synchronization in post is almost immediate and works even when the camera audio is unusable.

- The internal clocks of cameras tend to drift over the course of the day. Dedicated generators declare less than one frame of drift in 24 hours.
- Generators are set to the same frame rate as the camera.
- After the lunch break or a battery change it is worth checking that all the machines show the same time.

With several cameras or long takes, timecode pays off quickly. On a small job, a bit of care and a slate are enough.

## Sample rate and frame rate

Unless there are special requests I record at 48 kHz and 24 bit, the audio standard for video, also requested by the Netflix specifications for production sound. The frame rate is decided by the video department: in Europe usually 25 or 50 frames per second, or multiples for slow motion; in the United States 30 (29.97). As a sound mixer I deal with the technical side of the audio, and I ask for the frame rate only to set the timecode.

## In post: who syncs and how

Synchronization is done by the editor, or whoever stands in for them, before editing. In DaVinci Resolve, in the Media page, you select the clips and right-click to choose Auto Sync Audio, based on waveform or timecode: the Append Tracks variant adds the recorder's tracks and also keeps the camera audio. In Premiere Pro you use Merge Clips, again by waveform or timecode.

What I need from the edit:

- all the recorder's tracks under each clip, even those that are not heard in the edit;
- the original names of the audio files;
- the AAF exported as I explain in the [guide to exporting the AAF](/en/insights/how-to-export-aaf-premiere-resolve-avid-final-cut/).

Are you preparing a shoot with separate audio, or do you have an edit ready for audio post? [Get in touch](/en/contact/).

## Sources

<ul class="fonti">
<li>Blackmagic Design, DaVinci Resolve manual, Auto Sync Audio (blackmagicdesign.com)</li>
<li>Adobe, Premiere Pro guide, synchronizing audio and video with Merge Clips (helpx.adobe.com)</li>
<li>Tentacle Sync, Sync E timecode generator product page (tentaclesync.com)</li>
<li>Netflix, Live Action Production Sound Best Practices (backlothelp.netflix.com)</li>
<li>RØDE, What is timecode and why do you need it (rode.com)</li>
</ul>

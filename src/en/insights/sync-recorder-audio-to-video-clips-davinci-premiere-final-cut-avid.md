---
titolo: "Syncing recorder audio to video clips in DaVinci Resolve, Premiere Pro, Final Cut Pro and Avid, keeping the original file names"
parola_evidenziata: "Syncing recorder audio"
titolo_seo: "Sync recorder audio to video clips and keep file names | Riccardo Vojvoda"
descrizione_seo: "How to sync recorder audio to video clips in DaVinci Resolve, Premiere Pro, Final Cut Pro and Avid, keeping the file names all the way to the AAF."
date: 2027-01-19
copertina: sincronizzare-audio-timeline-premiere.jpg
copertinaAlt: "Close-up of a Premiere Pro timeline, with the video clips on top and the audio waveforms lined up below"
copertinaCredito: "Photo: Peter Stumpf, Unsplash"
chiave: articolo-s57
categoria: Presa diretta
per_chi: ["montatore", "regista-produzione"]
argomento: ["presa-diretta", "consegna-materiali"]
tags: ["approfondimenti_en", "audio sync", "DaVinci Resolve", "Premiere Pro", "Final Cut Pro", "Avid Media Composer", "production sound", "poly wav", "AAF", "video editor"]
domande_faq:
  - d: "How do you sync audio from an external recorder in DaVinci Resolve?"
    r: "On the Media page, right-click the bin with audio and video and choose Auto Sync Audio, with Timecode or Waveform under Synchronize Using. Retain embedded audio also keeps the camera audio on a separate track."
  - d: "How do I see the original audio file name after syncing in Resolve?"
    r: "In the Media Pool in list view, in the Synced Audio column. On the timeline, turn on View > Show File Names and View > Overlay Synced Audio File Names. In the AAF from the Pro Tools preset, the audio files take the name of the synced file."
  - d: "Is Merge Clips or Synchronize better in Premiere Pro?"
    r: "Merge Clips syncs by In Point, Out Point, Timecode or Clip Marker, and the merged clip takes the name of the video clip. For the waveform, use Clip > Synchronize in the sequence, with the Audio option: every audio clip remains the recorder file with its own name."
  - d: "Does Final Cut Pro keep the recorder's microphone names?"
    r: "Yes, if \"Assign iXML track names if available\" is on under Settings, Import: the channel names written by the recorder become subroles. Sync with Clip > Synchronize Clips, and get the AAF with X2Pro."
  - d: "How do you sync production sound in Avid Media Composer?"
    r: "Select the video and audio clips in the bin and choose Clip > AutoSync, with Source Timecode, Inpoints or Waveform Analysis. The subclip gets the .sync.1 extension, and the Source File column shows the original name of the audio file."
---
The production sound recorder writes one file per take, often a poly WAV with one channel per microphone. If its name gets to the AAF intact, whoever does the audio post finds the take and its alternates in seconds. Here is how to sync it to the video clips, program by program.

<div class="riquadro">

**The short answer.** In all four programs you sync with whichever method is most convenient among timecode, slate and waveform, and you set one mono channel per microphone. DaVinci Resolve uses Auto Sync Audio, Premiere Pro Merge Clips or Synchronize, Final Cut Pro Synchronize Clips, Avid Media Composer AutoSync. Before the final AAF, a test on 2 or 3 clips shows whether the audio clips still carry the name of the recorder file.

</div>

How to choose between timecode, slate and waveform is in the [guide to timecode, slate and sync](/en/insights/timecode-slate-sync-audio-and-video-from-set-to-post/); how to name takes and what to deliver to the editor is in the [guide to audio takes](/en/insights/organize-audio-takes-from-set-to-edit-what-to-deliver-to-the-editor/).

## Before syncing, in any program

- **The files as they come out of the recorder.** Take-001, Take-002 and so on are the link to the [sound report](/en/insights/sound-report-location-sound-what-it-contains/).
- **One mono channel per microphone**, each on its own track.
- **The most convenient method** among timecode, the waveform of the camera audio and the clap of the slate.
- **Tracks** with the same names they had when they reached the edit.

## DaVinci Resolve

Steps from the DaVinci Resolve 21 manual, Media page.

1. Right-click the audio clips, Clip Attributes, Audio tab: Mono format for each channel, so every microphone gets its own track.
2. Right-click the bin with audio and video (or several selected bins), Auto Sync Audio. Under Synchronize Using choose Timecode or Waveform.
3. For a slate with no timecode and no camera audio: set an In, Out or Marker on the clap, in both clips. Sync one pair at a time with right-click, Audio Sync > Auto Sync Audio.
4. Retain embedded audio keeps the camera audio on a separate track. With Retain Video Metadata off, the video clip takes scene and take from the audio file. Then Sync.

Where to read the name of the recorder file:

- in the Media Pool in list view, Synced Audio column;
- by right-clicking the video clip, Audio Sync > Reveal synced audio in Media Pool;
- on the timeline, with View > Show File Names and then View > Overlay Synced Audio File Names.

In an AAF exported with the Pro Tools preset on the Deliver page, the audio files take the name and timecode of the synced file, and each track carries the name you gave it.

## Premiere Pro

1. In the Project panel, right-click the poly WAV, Modify > Audio Channels: Mono format, one clip per channel.
2. With timecode or a marked slate: select video and audio in the Project panel and choose Clip > Merge Clips. The sync point can be In Point, Out Point, Timecode or Clip Marker; Remove Audio from AV Clip removes the camera audio. The merged clip takes the name of the video clip and cannot be resynced.
3. With the waveform: Merge Clips does not use it. Put video and audio in a sequence, select them, choose Clip > Synchronize with the Audio option, then Clip > Link to keep them together.

With Synchronize, every audio clip in the sequence remains the recorder file, with its own name. Merged clips must be flattened before export (see the AAF guide below).

## Final Cut Pro

1. Before importing: Final Cut Pro > Settings (Command-comma), Import, Audio Roles section, tick "Assign iXML track names if available". The channel names written by the recorder become subroles, each on its own channel.
2. In the browser, select video and audio and choose Clip > Synchronize Clips (Option-Command-G). "Use audio for synchronization" uses the waveform; "Disable audio components on AV clips" turns off the camera audio. With custom settings you can choose Timecode or First Marker on the Clip.
3. If you untick "Hide original clips", the original files stay visible in the browser.
4. With the clip in the timeline, in the Audio inspector, Audio Configuration section, Channels menu: Mono, so every microphone is a separate component.

Clip > Open Clip shows what is inside the synchronized clip. The AAF is made with X2Pro, which turns roles into track groups.

## Avid Media Composer

1. Link to or import the poly WAV files directly: that way the Source File column in the bin shows the original file name, extension included. Keep it visible next to the clip name.
2. Select the video and audio clips in the bin and choose Clip > AutoSync. In the Sync Selection window: Source Timecode if there is shared timecode, Inpoints if the clap is marked on both, Waveform Analysis (from Media Composer 8.10) for the waveform.
3. The synced subclip gets the .sync.1, .sync.2 extension and so on.

## The test on 2 or 3 clips

While the edit is under way, I ask the editor for a test AAF with 2 or 3 clips, before the final export. I check that:

- there is one mono channel per microphone;
- the audio clips carry the name of the recorder file;
- the tracks have the same names they had when they reached the edit;
- there are at least 5 seconds of handles before and after every clip.

The options for the final export are in the [guide to exporting the AAF](/en/insights/how-to-export-aaf-premiere-resolve-avid-final-cut/).

## The message to copy for the editor

<div class="riquadro">

Hi, for syncing use whichever method is most convenient among timecode, slate and waveform. I ask for one mono channel per microphone and for the audio clips to keep the name of the recorder file (Take-001, Take-002...), with the tracks named as they reach you. When you have 2 or 3 clips edited, could you send me a test AAF with at least 5 seconds of handles? I'll check it and confirm the options for the final one. Thanks!

</div>

About to sync your footage and want to test the AAF before you start? [Write to me](/en/contact/).

## Sources

<ul class="fonti">
<li>Blackmagic Design, DaVinci Resolve 21 Reference Manual, Syncing Audio and Video and Pro Tools preset (blackmagicdesign.com)</li>
<li>Adobe, Premiere guide, Merge Clips, Synchronize and Modify Audio Channels (helpx.adobe.com)</li>
<li>Apple, Final Cut Pro User Guide, Sync audio and video (support.apple.com)</li>
<li>Apple, Final Cut Pro User Guide, audio roles from iXML and channel configuration (support.apple.com)</li>
<li>Avid, New in Media Composer v8.10, AutoSync with Waveform Analysis (resources.avid.com)</li>
<li>Avid, File-based Workflows Guide, Source File column (resources.avid.com)</li>
</ul>

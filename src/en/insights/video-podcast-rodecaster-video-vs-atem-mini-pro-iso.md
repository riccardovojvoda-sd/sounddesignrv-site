---
titolo: "Video podcast: one machine for switching and audio, or two? RØDECaster Video and ATEM Mini Pro ISO compared"
parola_evidenziata: "one machine"
titolo_seo: "Video podcast: RØDECaster Video or ATEM Mini Pro ISO? | Riccardo Vojvoda"
descrizione_seo: "Video podcast with several cameras and voices: when the RØDECaster Video is enough and when to split audio and video with RØDECaster Pro II and ATEM Mini Pro ISO. Connections, tracks, remote guests."
date: 2027-02-16
copertina: podcast-video-due-persone-microfoni-camera.jpg
copertinaAlt: "Two people wearing headphones smile at a round table in front of two microphones, with a camera in the foreground on the right"
copertinaCredito: "AI-generated image (FLUX.2)"
chiave: articolo-s58
categoria: Location sound
per_chi: ["regista-produzione", "agenzia"]
argomento: ["presa-diretta", "voce"]
tags: ["approfondimenti_en", "video podcast", "RØDECaster Video", "RØDECaster Pro II", "ATEM Mini Pro ISO", "multicamera", "multitrack", "mix-minus", "DaVinci Resolve", "microphones"]
domande_faq:
  - d: "RØDECaster Video or ATEM Mini Pro ISO for a video podcast?"
    r: "With three or four wired microphones and a sound engineer on site, use two machines: RØDECaster Pro II for audio and ATEM Mini Pro ISO for video. With one or two voices and one person at the controls, the RØDECaster Video is simpler, because it combines audio and switching in one machine."
  - d: "How many microphones can you connect to the RØDECaster Video?"
    r: "It has two XLR inputs. Other voices can come from two RØDE wireless transmitters, from USB microphones of the same brand or from a RØDECaster Pro II connected via USB. With four wired microphones, it isn't enough on its own."
  - d: "How do you connect a mixer to the ATEM Mini Pro ISO?"
    r: "The mixer's left output goes to input 1 of the ATEM and the right one to input 2, both set to line. Each input is stereo, so a single Y cable from two 6.3 mm mono jacks to one stereo mini jack also works."
  - d: "Should each voice in a video podcast be recorded on a separate track?"
    r: "Yes. With one track per voice you can correct one person in post without touching the others. If you have little experience with EQ and compression, record the voices clean, because wrong compression stays in the file."
  - d: "How do you record a remote guest in a video podcast?"
    r: "The guest must hear everyone except themselves, using the RØDECaster's mix-minus function on the USB channel of the computer used for the call. To record them you can use Riverside, which saves each participant on a separate track, or OBS with VDO.Ninja, which are free."
---

A video podcast with three cameras and four voices can be recorded in two ways: with a mixer for the voices and a switcher for the pictures, or with a single machine that does everything. The choice depends on how many people speak and who is at the controls.

<div class="riquadro">

**The short answer.** With three or four wired microphones and a sound engineer on site, use two machines: RØDECaster Pro II for audio, ATEM Mini Pro ISO for video. With one or two voices and one person at the controls, the RØDECaster Video is simpler: it has two XLR inputs, four HDMI inputs, a single drive for all the files, and it can switch cameras by itself based on who is speaking. In both cases each voice should be recorded on its own track: clean, if you have little experience with EQ and compression.

</div>

For the corporate podcasts we prepare with <a href="https://cromostudio.it/" target="_blank" rel="noopener">CROMO</a>, the video and film production company I work with, we chose two separate machines.

## How many microphones you can connect

- **ATEM Mini Pro ISO.** It has four HDMI inputs for the cameras and two mini jack audio inputs. A studio microphone with an XLR cable needs a mixer or a preamp in between.
- **RØDECaster Pro II.** It has four XLR inputs with power for condenser microphones, and four headphone outputs with independent volume.
- **RØDECaster Video.** It has two XLR inputs and two headphone outputs. Other voices can come from two RØDE wireless transmitters, from USB microphones of the same brand or from a RØDECaster Pro II connected via USB. With four wired microphones, it isn't enough on its own.

## Two machines: how to connect them

I used two cables: the mixer's left output into input 1 of the ATEM, the right one into input 2. With the RØDECaster you start from the two line outputs, in the same way. Each ATEM input is stereo, so a single Y cable also works, from two 6.3 mm mono jacks to one stereo mini jack, and the second input stays free. Then there are four things to check.

1. **Input set to line.** In the ATEM's audio settings, choose "line" instead of "microphone" for each input you use. With two cables, in the ATEM's mixer input 1 is panned left and input 2 right. Listen on headphones to make sure both sides are there: if one is missing, the "Split Audio" option divides the input into two mono channels.
2. **Level.** I made this connection with an analogue mixer: I sent the ATEM a finished mix, averaging around -16 LUFS.
3. **Output volume.** The RØDECaster's line outputs are the ones for the speakers, and the knob on the front changes their level. Once it is set, nobody touches it again, and whoever follows the audio listens on headphones.
4. **Sync.** Some cameras send the picture with a slight delay and the voice arrives first. Clap your hands in front of the cameras, watch the clip back and, if needed, add delay in the ATEM's mixer: it is set in frames.

## One track per voice, a finished mix live

I record each voice on its own track, so in post I can correct one person without touching the others. The mix, with the levels already balanced, goes to the switcher, for the live stream and the live-edited programme.

EQ and compression can be recorded with the voice or added in post. It depends on your experience:

- **If you have some experience,** record them live. When the result is good you save work in post, if there is any post after the live stream.
- **If you have little,** record the voices clean. Wrong compression stays in the file, while a clean voice can still be worked on later.

For clean voices, on the RØDECaster Pro II you turn on multitrack recording, choose "pre-fader" and bypass the effects. The RØDECaster Video has the same options.

Three tools help keep the mix level steady:

- a compressor on each RØDECaster channel, which brings quiet words closer to loud ones;
- the Compellor, also in the RØDECaster Pro II, a compressor that works on the whole mix;
- a plugin such as Waves Playlist Rider, on a slow setting, if the audio goes through a computer.

A person who follows only the audio can also do it by hand, with the faders.

## What you open in DaVinci Resolve

- **With the ATEM Mini Pro ISO.** On the drive you find the programme as it was cut live, one file per camera, the audio in WAV and a DaVinci Resolve project with the cuts already in the timeline. The tracks of the individual voices are on the RØDECaster's card: they have to be imported and aligned using the mix recorded by the ATEM as a guide. The steps are in the [guide to syncing](/en/insights/sync-recorder-audio-to-video-clips-davinci-premiere-final-cut-avid/).
- **With the RØDECaster Video.** Video and audio end up on the same USB drive. With the ISO and EDL Export options on, the machine creates a "timeline.otio" file that DaVinci Resolve imports as a timeline, with cuts, scenes and graphics. Make a test recording and check that all the audio tracks are there.

## If a guest is remote

The guest must hear everyone except themselves, otherwise their own voice comes back late in their headphones. Both RØDECasters have a dedicated function, "mix-minus", to be turned on for the USB channel of the computer used for the call.

There are two ways to record the guest. I haven't tried them on a real episode yet: I'm relying on the documentation.

- **Riverside.** It records each participant on a separate track. The plans are on the <a href="https://riverside.com/pricing" target="_blank" rel="noopener">pricing page</a>.
- **OBS with VDO.Ninja.** Both are free. OBS alone can't bring guests in: VDO.Ninja creates a link, the guest opens it in the browser and appears in OBS as a source. The incoming audio is affected by the connection, so it is best to record on the guest's computer too, with VDO.Ninja's own function, and have them send you the file.

For a quality closer to the set, you can ship the guest a kit: a USB microphone with a headphone socket, closed headphones and a table stand.

## Which headphones, and for whom

- **People speaking: semi-open.** Only the voices go through the headphones, at a moderate volume, and the spill into the microphone isn't a problem. They are also more comfortable.
- **Whoever follows the audio: closed.** They isolate from the room and make noise and distortion easy to hear.

## Microphones in shot or out of frame

A dynamic microphone close to the mouth picks up little of the room and is visible in the picture. If you want it out of frame, you have to move it away and use a condenser microphone, which also picks up echo and noise. The picture is cleaner and the guest feels more at ease, but the room must be quiet and treated with panels and rugs, and the microphones cost more. I recommend it when the budget also covers the room. Otherwise, a microphone in shot gives a better sound.

For format, channel and publishing there is CROMO's guide: <a href="https://cromostudio.it/business/how-to-create-a-company-podcast" target="_blank" rel="noopener">how to create a company podcast</a>.

Are you preparing a video podcast? [Write to me](/en/contact/) with how many people speak and what room you record in: I'll tell you which setup fits and what you need for the audio.

## Sources

<ul class="fonti">
<li>RØDE, RØDECaster Video User Guide: inputs, audio, ISO recording, EDL Export, automatic camera switching</li>
<li>RØDE, RØDECaster Pro II User Guide: outputs, multitrack, Compellor, mix-minus</li>
<li>Blackmagic Design, ATEM Mini Manual: audio inputs, delay, ISO folder and DaVinci Resolve project</li>
<li>VDO.Ninja, documentation: recording on the guest's computer</li>
<li>Riverside, blog: separate audio tracks</li>
</ul>

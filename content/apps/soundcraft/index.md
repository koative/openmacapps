---
name: "SoundCraft"
summary: "Records, edits and mixes multitrack audio and MIDI in separate Edit and Mix windows, with plug-ins, automation and bouncing."
category: "Media"
tags:
  - audio
  - music
  - recording
  - daw
  - midi
  - mixing
  - cross-platform
alternativeTo: ["pro-tools", "logic-pro", "cubase", "reaper", "fender-studio-pro"]
repository: "https://github.com/storytold/soundcraft"
website: "https://getartcraft.com/apps/soundcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/soundcraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/soundcraft/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "soundcraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/soundcraft"
  - "https://github.com/storytold/soundcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/soundcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/soundcraft/releases/tag/v0.21.0"
  - "https://getartcraft.com/apps/soundcraft"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/soundcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.soundcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

SoundCraft records audio and MIDI onto tracks, lets you cut and arrange the clips in an Edit window, and balances them in a Mix window before you bounce the mix or its stems to files. The layout follows Avid Pro Tools closely: Shuffle, Slip, Spot and Grid modes, the Smart tool, playlists for comping takes, memory locations and AudioSuite offline processing.

It was written from scratch against public documentation, so it shares Pro Tools habits but none of its file formats. Pro Tools sessions do not open, and AAF and OMF interchange is still missing.

- Ten inserts and ten sends per track, with busses, aux inputs, VCAs and automatic plug-in delay compensation.
- Automation recorded live in Write, Touch, Latch and Trim passes.
- Built-in EQ, dynamics, reverbs, delays and modulation effects, plus a synth, a drum synth and a sampler. CLAP, VST3 and Audio Unit plug-ins load too.
- A piano roll, an event list and a score editor that exports MusicXML.
- A video track for scoring to picture, and buses from stereo up to 9.1.6 and Ambisonics.

Bounces go to WAV, AIFF or FLAC with a readout of true peak and integrated loudness. Compared with Logic Pro or Cubase, the instrument side is thin: three built-in instruments and no sound library. Every action is also a command, so a script or an AI agent can drive a session through the command-line tool or an MCP server.

SoundCraft is pre-alpha. You cannot yet choose the audio interface or buffer size, and playing a MIDI keyboard into it has been tested only on Linux. Version 0.21.0 is a universal app for Apple silicon and Intel Macs on macOS 11 or later, signed and notarized.

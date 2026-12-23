---
name: "Timbre"
summary: "Tunes all Mac sound for the speakers or headphones in use, with a hearing test and an equalizer."
category: "Media"
tags:
  - "audio"
  - "equalizer"
  - "headphones"
  - "menu-bar"
alternativeTo:
  - "soundsource"
repository: "https://github.com/aonetimeusername/timbre"
website: "https://nazaroff.studio/timbre"
license: "MIT"
licenseUrl: "https://github.com/aonetimeusername/timbre/blob/main/LICENSE"
download: "https://github.com/aonetimeusername/timbre/releases/latest"
freeDownload: true
macos: "14.2"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/aonetimeusername/timbre"
  - "https://github.com/aonetimeusername/timbre/releases/tag/v1.1.0"
  - "https://nazaroff.studio/timbre"
  - "https://github.com/aonetimeusername/timbre/blob/main/README.md"
  - "https://github.com/aonetimeusername/timbre/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/aonetimeusername/timbre/blob/main/Resources/AppIcon-1024.png", "credit": "Timbre contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Connect headphones and Timbre changes the sound to suit them; unplug them and it returns to the tuning for your Mac's speakers. It handles laptop speakers, headphones, wireless speakers and wired ones differently and remembers every output it has met.

It also guesses what is playing. Music, films, speech and games each have a mode, and Auto switches after a few seconds of the same kind of sound. Night evens out loud and quiet scenes, and Pure turns the tuning off. Hold a button in the panel to hear the original at the same loudness, which makes it easy to judge whether you like the change.

- A five-minute hearing test lifts the tones each ear hears less well. It is not a medical test.
- A room measurement plays three sweeps and trims the bass your room exaggerates.
- A ten-band equalizer and four simple knobs are saved for each output, or for each artist.

SoundSource can set volume, effects and output for single apps. Timbre cannot: it processes everything the Mac plays, or nothing. In exchange there is far less to configure.

It works by recording system audio, so macOS asks for the System Audio Recording permission. The sound is processed on the Mac. The processing adds about 12 milliseconds, too much if you monitor an instrument live. A small speaker will not gain real deep bass either, only harmonics that suggest it.

Timbre needs macOS 14.2 or later. The build is universal, signed and notarized.

---
name: "Stelix"
summary: "Splits whatever the Mac plays into vocals, drums, bass and other stems live, or into six stems from a recording or file."
category: "Media"
tags:
  - audio
  - music
  - menu-bar
  - local-ai
  - apple-silicon
repository: "https://github.com/stelix-app/stelix"
website: "https://getstelix.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/stelix-app/stelix/blob/main/LICENSE"
download: "https://github.com/stelix-app/stelix/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/stelix-app/stelix"
  - "https://github.com/stelix-app/stelix/blob/main/LICENSE"
  - "https://github.com/stelix-app/stelix/releases/tag/1.2.0"
  - "https://getstelix.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/stelix-app/stelix/blob/main/App/Resources/AppIcon.icns
    credit: Stelix contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Stelix sits in the menu bar and separates the sound your Mac is playing into stems. In Live mode it splits any app's audio into vocals, drums, bass and the rest, about a second behind on a fast Mac. You turn each stem up or down, hold one to solo it, or pick a preset such as Vocals Only.

Studio mode takes longer and sounds better. You record what the Mac plays or drop in an audio file, and Stelix produces six stems by adding guitar and piano. They play in a built-in player and save as WAV files under Music.

- Transpose by up to 12 semitones while the drums stay put.
- Change Studio playback from 20 to 200 percent speed without shifting the pitch.
- On macOS 27, tempo, key and an optional click track come from Apple's on-device music framework.

Separation runs on Demucs and BS-Roformer models, which Stelix downloads from their original sources on request and checks by SHA-256. All of them together take about 2.3 GB. Audio stays on the Mac, and no audio driver is installed. When neither mode is on, Stelix is out of the audio path entirely.

Stelix needs an Apple silicon Mac and macOS 15 or later. Studio's larger models can use 8 to 9 GB of memory on a four-minute song. Version 1.2.0 is not notarized, so the first launch has to be allowed in System Settings.

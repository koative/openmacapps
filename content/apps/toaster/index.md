---
name: "Toaster"
summary: "Listens to whatever the Mac is playing and writes the song out as live Strudel code, with visuals that move to it."
category: "Media"
tags:
  - music
  - live-coding
  - visualization
  - audio
  - fun
repository: "https://github.com/StopBanning/toaster"
website: "https://toaster.locust.lol"
license: "MIT"
licenseUrl: "https://github.com/StopBanning/toaster/blob/main/LICENSE"
download: "https://github.com/StopBanning/toaster/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/StopBanning/toaster"
  - "https://github.com/StopBanning/toaster/blob/main/LICENSE"
  - "https://github.com/StopBanning/toaster/releases/tag/v0.5.13"
  - "https://toaster.locust.lol"
  - "https://strudel.cc"
assets:
  - path: ./assets/icon.png
    source: https://github.com/StopBanning/toaster/blob/main/build/icon.png
    credit: Toaster contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Toaster listens to the music playing on your Mac, from Spotify, YouTube or anything else, and types it out as code for Strudel, the live-coding music language. Within a few seconds of a song starting it finds the beat, then the kick, clap and hi-hat, the bass line, the chords and the key. Each part becomes a named line that lights up as it plays, and the code keeps rewriting itself as the song changes.

It works by ear, without an AI model: it sorts the hits it hears, finds the tempo and bar lines from where they land, and reads the harmony from the low notes. The result is a sketch of the song rather than a transcription. Press Shift+O and the live code opens in strudel.cc, ready to play and edit.

- Press X and Toaster separates the song into drums, bass, voice and the rest on your own computer with Meta's Demucs model, then saves code that replays the record's own sounds.
- Eleven visual scenes react to the music, from planets cut on the kick to a handheld rhythm game.
- The webcam view, off until you press C, follows hand gestures that frame the picture or change the theme.
- A library draws album covers in text characters for your music folder, Spotify and radio streams.
- M records the window with its sound into the Movies folder.

Toaster needs the permission to record system audio, which is how it hears the music; it does not record the screen. The Mac download is a Universal app for Apple silicon and Intel on macOS 13 or later. It is not signed by Apple, so you choose Open Anyway in Privacy & Security the first time. It offers new versions itself and checks each download against the checksum GitHub lists.

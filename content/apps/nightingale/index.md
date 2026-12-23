---
name: "Nightingale"
summary: "Turns songs you own into karaoke, with separated vocals, timed lyrics, pitch scoring and up to four singers."
category: "Media"
tags:
  - lyrics
  - music
  - audio
  - microphone
  - cross-platform
repository: https://github.com/rzru/nightingale
website: https://nightingale.cafe
license: "GPL-3.0-or-later"
licenseUrl: https://github.com/rzru/nightingale/blob/master/LICENSE
download: https://github.com/rzru/nightingale/releases/latest
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/rzru/nightingale
  - https://github.com/rzru/nightingale/blob/master/LICENSE
  - https://github.com/rzru/nightingale/releases/tag/v1.5.0
  - https://nightingale.cafe
  - https://nightingale.cafe/docs/troubleshooting/
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/rzru/nightingale/releases/download/v1.5.0/Nightingale_1.5.0_aarch64.dmg
    credit: Nightingale contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Nightingale makes karaoke tracks from the music you already have. It lowers the lead vocal, puts word-by-word lyrics on screen and scores your pitch through the microphone while you sing.

- Songs come from local audio, video and UltraStar files, or from a Plex, Jellyfin or Navidrome server.
- Lyrics are looked up on LRCLIB, read from an LRC file, or transcribed from the recording when none exist.
- Key, tempo and the level of the guide vocal can be changed per song.
- Two to four people can sing together, each with a separate microphone, and profiles keep their own scores.
- Backgrounds can be the source video, animated shaders, Pixabay clips or your own pictures.

Splitting the vocals and timing the words happen on your computer. That takes a while for each new song, and the result is kept so the next play starts at once. A Mac with Apple silicon uses its graphics chip for part of the work; other Macs fall back to the processor.

The first launch downloads its own copies of ffmpeg, Python and the speech and audio models. This adds up to several gigabytes, so allow time and disk space before a party.

Separate disk images cover Apple silicon and Intel, and versions exist for Windows, Linux and self-hosting. Version 1.5.0 is not notarized. macOS may say the app is damaged, and the project's instructions then have you clear the quarantine flag with one Terminal command.

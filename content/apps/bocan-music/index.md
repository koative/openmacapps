---
name: "Bòcan Music"
summary: "Plays local, Subsonic and Jellyfin music plus podcasts, with gapless playback, a 10-band EQ and smart playlists."
category: "Media"
tags:
  - music-player
  - audio-player
  - podcasts
alternativeTo:
  - musicbee
  - itunes
  - apple-music
repository: "https://github.com/bocan/bocan-music"
website: "https://bocan.app/"
license: "Apache-2.0"
licenseUrl: "https://github.com/bocan/bocan-music/blob/main/LICENSE"
download: "https://github.com/bocan/bocan-music/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/bocan/bocan-music"
  - "https://github.com/bocan/bocan-music/blob/main/LICENSE"
  - "https://github.com/bocan/bocan-music/releases"
  - "https://bocan.app/"
  - "https://bocan.app/privacy/"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Bòcan Music listing songs with artist, album, year and format columns, with playback controls at the bottom."
    source: "https://github.com/bocan/bocan-music/blob/e4ced41bfbdc938d18b3bac02210bd8ae104654b/website/src/assets/img/og.png"
    credit: "Bòcan Music contributors"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/bocan/bocan-music/releases/download/v2.24.0/Bocan.dmg"
    credit: "Chris Funderburg (Bòcan Music project)"
    license: "Apache-2.0; upstream app icon, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/bocan/bocan-music/blob/e4ced41bfbdc938d18b3bac02210bd8ae104654b/website/src/assets/img/og.png"
    credit: "Bòcan Music contributors"
    license: "Apache-2.0 (repository license); upstream project screenshot, trademarks retained"
---

Point Bòcan at your music folders and it plays them as a library of albums, artists and genres, with gapless transitions for live records and mixes. An FFmpeg bridge covers formats such as Ogg Vorbis, Opus, WavPack and DSD. Sound can be shaped with a 10-band EQ, ReplayGain and crossfade.

It also does more than play local files:

- Streams from Subsonic, Navidrome, Airsonic and Jellyfin servers you add.
- Subscribes to podcasts, downloads episodes and keeps internet radio stations.
- Builds smart playlists from rules and imports or exports M3U, PLS and XSPF.
- Identifies tracks by audio fingerprint and writes the corrected tags back.
- Syncs one way to a paired Android phone over your local network.

Compared with Apple Music, Bòcan has no subscription and asks for no account. Scrobbling, online lyrics and the Deep Dive artist reports from MusicBrainz and Wikipedia stay off until you enable them. Immersive Mode, a full-screen visualizer view, is labeled experimental.

Bòcan requires macOS 15 or later on Apple silicon, and the download is notarized. It checks for updates daily. The developer says it sends no usage statistics, and crash reports, if you turn them on, stay on the Mac.

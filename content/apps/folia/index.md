---
name: "Folia"
summary: "Plays local files, Navidrome and Chinese streaming services with full-screen animated lyrics that follow the song word by word."
category: "Media"
tags:
  - music-player
  - music
  - lyrics
  - streaming
  - cross-platform
repository: "https://github.com/chthollyphile/folia-major"
website: "https://folia-site.cielaniska.top/"
license: "AGPL-3.0"
licenseUrl: "https://github.com/chthollyphile/folia-major/blob/main/LICENSE"
download: "https://github.com/chthollyphile/folia-major/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/chthollyphile/folia-major"
  - "https://github.com/chthollyphile/folia-major/blob/main/README.en.md"
  - "https://github.com/chthollyphile/folia-major/blob/main/LICENSE"
  - "https://github.com/chthollyphile/folia-major/releases/tag/v0.8.2"
  - "https://folia-site.cielaniska.top/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/chthollyphile/folia-major/blob/main/build/icon.png
    credit: Folia contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Folia plays music with the lyrics as the main event. Start a song and the window fills with its words, animated line by line or word by word in one of several themes, from drifting type to stage-like layouts that adjust to the window size. An AI step can generate a background and colour scheme from the song's mood and lyrics.

Music comes from several places. Local folders are indexed on the Mac, and a Navidrome server works for a self-hosted library. The rest are online services that Folia reaches through their unofficial interfaces: NetEase Cloud Music, Kugou and QQ Music, plus Bodian Music, YouTube Music, Spotify and Qishui Music in the desktop app. You sign in to each with your own account, and what plays depends on that account.

For local songs, Folia matches lyrics and cover art from the online services, and you can correct a wrong match by hand. A lyrics file with the same name in the same folder is picked up automatically, in LRC, VTT, TTML and several word-timed formats. It can also take the now-playing track from another player through a local service and draw that song's lyrics instead.

Mods called Folium add lyric animations, backgrounds, commands and new music sources, installed from a market inside Settings. The interface is in Simplified and Traditional Chinese, English, Indonesian and Vietnamese.

Folia is an Electron app with separate downloads for Apple silicon and Intel Macs, and it needs macOS 12 or later. Version 0.8.2 is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy & Security. The project notes that copyright in the streamed music and lyrics stays with the rights holders.

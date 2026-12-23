---
name: "Gophony"
summary: "Plays YouTube Music in a desktop window with synced lyrics, a 10-band equalizer and a mini player."
category: "Media"
tags:
  - music-player
  - music
  - youtube
  - lyrics
  - equalizer
  - cross-platform
repository: "https://github.com/ChengAoShen/Gophony"
website: "https://chengaoshen.github.io/Gophony/"
license: "MIT"
licenseUrl: "https://github.com/ChengAoShen/Gophony/blob/main/LICENSE"
download: "https://github.com/ChengAoShen/Gophony/releases/latest"
freeDownload: true
macos: "12"
arch: both
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/ChengAoShen/Gophony"
  - "https://github.com/ChengAoShen/Gophony/blob/main/LICENSE"
  - "https://github.com/ChengAoShen/Gophony/releases/tag/v0.2.4"
  - "https://chengaoshen.github.io/Gophony/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ChengAoShen/Gophony/releases/download/v0.2.4/gophony-0.2.4-arm64.dmg
    credit: Gophony contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Sign in with your Google account and Gophony shows your YouTube Music library, mixes and history in its own window. The interface is drawn by the app, while the sound comes from the official YouTube Music web player running in a hidden web view. Your plan therefore works as it does in the browser, including the higher bitrate that comes with Premium.

- Lyrics scroll in time with the song, and clicking a line jumps to it.
- Lyrics can also float over the desktop.
- A 10-band equalizer adjusts the sound.
- Songs switch to their music video and back without a break.
- Paste a YouTube link into the search field to play it.
- Media keys and global shortcuts work from any app, and a mini player stays on top.

Synced lyrics come from LRCLIB, which receives the title, artist, album and length of the song. Gophony also shows the current song on your Discord profile until you switch that off in Settings. Last.fm scrobbling is optional and needs your own API key.

Nothing is downloaded for offline listening. Gophony is unofficial and has no connection to Google, so a change on YouTube's side can break it.

The app is small, about 20 MB, because it does not bundle a browser. It needs macOS 12 or later and has separate notarized downloads for Apple silicon and Intel. There are no automatic updates yet; you fetch new versions from the release page.

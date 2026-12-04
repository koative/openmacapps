---
name: "Radif"
summary: "Plays YouTube Music in its own Mac window with synced lyrics, a video mode and media key support; needs Premium."
category: "Media"
tags:
  - music
  - music-player
  - youtube
  - streaming
  - notch
repository: https://github.com/yuvrajangadsingh/radif
website: https://www.yuvrajangadsingh.com/radif
license: "GPL-3.0"
licenseUrl: https://github.com/yuvrajangadsingh/radif/blob/main/LICENSE
download: https://github.com/yuvrajangadsingh/radif/releases/latest
macos: "10.15"
arch: both
notarized: false
freeDownload: true
homebrew: "yuvrajangadsingh/tap/radif"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/yuvrajangadsingh/radif", "https://github.com/yuvrajangadsingh/radif/blob/main/LICENSE", "https://github.com/yuvrajangadsingh/radif/blob/main/README.md", "https://github.com/yuvrajangadsingh/radif/releases/tag/mac-v1.0.2", "https://www.yuvrajangadsingh.com/radif", "https://github.com/yuvrajangadsingh/homebrew-tap/blob/main/Casks/radif.rb"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/yuvrajangadsingh/radif/blob/main/src-tauri/icons/icon.png
    credit: Radif contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Radif plays YouTube Music in a Mac window of its own instead of a browser tab. Sign in with a Google account that has YouTube Music Premium, and your playlists, likes, albums, artists, radio and search appear in a sidebar. On a free account it shows a Premium prompt and plays nothing.

It draws its own interface from YouTube Music's API rather than wrapping the website, so media keys and Now Playing in Control Center stay in step with it.

- A fullscreen player shows the cover and synced lyrics from YouTube Music or LRCLIB, and crossfades between tracks.
- Video mode plays a track's music video at 360p up to 4K.
- The player can sit along the bottom, on the right, or in a small window pinned on top.
- On Macs with a notch, the song title can slide out of it when a track starts or pauses; this is off by default.

Audio comes through yt-dlp, which Radif downloads on first launch, about 50 MB. With Deno installed, most songs stream at up to 271 kbps Opus, and around 130 kbps without it. Playback can break when YouTube changes its internals, until yt-dlp catches up. Sign-in happens on Google's own page, and the session cookies stay on the Mac.

Radif is an unofficial client with no tie to Google. The 1.0.2 disk image runs on Apple silicon and Intel and declares macOS 10.15 or later, though the developer has tested it only on macOS 27. It is ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it in Privacy & Security.

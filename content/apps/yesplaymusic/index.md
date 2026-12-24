---
name: YesPlayMusic
summary: Plays your local music with lyrics and an equalizer, and adds sources such as Plex, Jellyfin or Navidrome through plugins.
category: Media
tags:
- music
- lyrics
- plugins
- cross-platform
- music-player
repository: https://github.com/qier222/YesPlayMusic
website: https://yesplaymusic.0xtangerine.com
license: GPL-3.0
licenseUrl: https://github.com/qier222/YesPlayMusic/blob/main/LICENSE
download: https://github.com/qier222/YesPlayMusic/releases/latest
macos: '13'
arch: both
homebrew: "yesplaymusic"
freeDownload: true
featured: false
added: '2026-10-17'
verified: '2026-12-24'
icon: ./assets/icon.png
sources:
- https://github.com/qier222/YesPlayMusic
- https://github.com/qier222/YesPlayMusic/blob/main/LICENSE
- https://github.com/qier222/YesPlayMusic/blob/main/SECURITY.md
- https://github.com/qier222/YesPlayMusic/releases
- https://formulae.brew.sh/cask/yesplaymusic
assets:
- path: ./assets/icon.png
  source: https://github.com/qier222/YesPlayMusic/blob/df823c20a18a5a9f4f58cd2cc95e1a7869170ee3/mygo/internal/ui/assets/app_icon.png
  credit: qier222 and YesPlayMusic contributors
  license: GPL-3.0 repository asset; YesPlayMusic name and icon retained by the project
---

Add your music folders and YesPlayMusic reads the tags, cover art and `.lrc` lyrics, then lines the albums up on a shelf like record spines. It opens FLAC, MP3, M4A, WAV, OGG and other common formats, without gaps between tracks.

- A 10-band equalizer with presets, plus ReplayGain to even out volume
- A sleep timer that fades the music out
- Lyrics with translations beside the play queue
- Media controls in Control Center and on the lock screen

Older versions were a client for NetEase Cloud Music. Version 3 is a rewrite that comes with no online service at all. Everything beyond local files is a plugin you install yourself, and the project publishes ones for Plex, Jellyfin, Emby, WebDAV and Subsonic servers such as Navidrome. Last.fm and ListenBrainz scrobbling are plugins too. The Electron app that signed in to NetEase remains on the repository's `1.x` branch.

Third-party plugins are other people's code. Each one runs in a sandbox, lists the websites it may contact, and needs your permission before it can start a program on your Mac. Install only those you trust.

A built-in MCP server can let an AI assistant search and control playback. You turn it on in Settings, and by default it listens only on your own computer.

Version 3.2 needs macOS 13 or later and has separate downloads for Apple silicon and Intel. It updates itself.

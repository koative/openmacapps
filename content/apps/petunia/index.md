---
name: Petunia
summary: Plays YouTube Music in its own Mac window, with synced lyrics, video and controls in the menu bar.
category: Media
tags:
  - music
  - music-player
  - streaming
  - youtube
  - lyrics
alternativeTo:
  - spotify
repository: https://github.com/TuguiDragos/Petunia
website: https://github.com/TuguiDragos/Petunia
license: GPL-3.0
licenseUrl: https://github.com/TuguiDragos/Petunia/blob/main/LICENSE
download: https://github.com/TuguiDragos/Petunia/releases/latest
freeDownload: true
macos: '26'
arch: apple-silicon
homebrew: tuguidragos/tap/petunia
featured: false
added: '2026-12-27'
verified: '2026-12-27'
sources:
  - https://github.com/TuguiDragos/Petunia
  - https://github.com/TuguiDragos/Petunia/blob/fedf9555c76300313bc444945611874b0a5346de/README.md
  - https://github.com/TuguiDragos/Petunia/blob/fedf9555c76300313bc444945611874b0a5346de/Sources/Petunia/WebEngine.swift
  - https://github.com/TuguiDragos/Petunia/blob/fedf9555c76300313bc444945611874b0a5346de/Sources/Petunia/LyricsService.swift
  - https://github.com/TuguiDragos/Petunia/blob/main/LICENSE
  - https://github.com/TuguiDragos/Petunia/releases/tag/v1.1.1
assets: [{"path": "./assets/icon.png", "source": "https://github.com/TuguiDragos/Petunia/blob/fedf9555c76300313bc444945611874b0a5346de/readme-assets/petunia-icon.png", "credit": "Țugui Dragoș", "license": "GPL-3.0; upstream app icon, trademarks retained"}]
screenshots: []
icon: ./assets/icon.png
---

Play YouTube Music in a window of its own instead of a browser tab. Petunia opens the YouTube Music page out of sight, lets it play the song and draws its own screens for search, albums, artists and playlists. The music goes on after you close the window, and you can control it from the menu bar, the media keys or Now Playing.

Synced lyrics light up as the words are sung, and clicking a line jumps to that moment. Videos play in the same window, up to 4K when the video has it. The window takes its colors from the cover of whatever is on.

Compared with Spotify, the catalog, the recommendations and the account are YouTube Music's, and only the player is open source. Pear Desktop, also listed here, wraps the same service, adds plugins and runs on older versions of macOS. Petunia leaves ads alone: without a Premium subscription, they play in full.

You sign in on Google's own page, or listen without an account. The session stays on your Mac until you sign out. To find lyrics, the app sends the title, artist and length of each song to LRCLIB, a free lyrics database. Turn lyrics off in Settings and nothing is sent.

Petunia needs macOS 26 or later and Apple silicon. The developer says each release is signed and notarized. The project is new, unofficial and unconnected to Google, so a change at YouTube Music can break it until an update arrives.

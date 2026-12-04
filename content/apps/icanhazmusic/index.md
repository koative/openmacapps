---
name: "iCanHazMusic"
summary: "Plays local music collections and Subsonic servers from large playlists, with gapless playback, CUE sheets and scrobbling."
category: "Media"
tags:
  - music-player
  - music
  - audio
alternativeTo:
  - foobar2000
repository: "https://github.com/deseven/iCanHazMusic"
website: "https://icanhazapps.d7.wtf/music"
license: "AGPL-3.0"
licenseUrl: "https://github.com/deseven/iCanHazMusic/blob/master/LICENSE"
download: "https://github.com/deseven/iCanHazMusic/releases/latest"
macos: "15.4"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/deseven/iCanHazMusic"
  - "https://github.com/deseven/iCanHazMusic/blob/master/LICENSE"
  - "https://github.com/deseven/iCanHazMusic/releases/tag/1.4.0"
  - "https://www.foobar2000.org/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/deseven/iCanHazMusic/blob/master/res/main.icns
    credit: iCanHazMusic contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

iCanHazMusic plays music from playlists you build by dragging in files, folders or playlist files. Each playlist can be grouped by album or shown as a flat list, and a Spotlight-style search finds a track across all of them. Playlists with hundreds of thousands of entries stay quick to scroll.

Playback runs on the app's own engine built on AVAudioEngine. It is gapless, seeks exactly and lets you set the resampling quality. On top of the formats macOS decodes, such as MP3, FLAC, ALAC, Opus and Vorbis, it reads WavPack, APE and CUE sheets.

- Subsonic-compatible servers such as Navidrome and Gonic appear as playlists. Tracks download as needed into a size-limited cache, or sync per playlist.
- Scrobbling goes to Last.fm, Libre.fm, ListenBrainz and other Audioscrobbler services, several at once.
- Lyrics come from file tags or, if you turn it on, from LRCLIB.
- Global hotkeys, media keys and a Dock menu control playback, and Discord can show the current track.

The developer built it as a long-time foobar2000 user, and the playlist-first layout shows it. Unlike foobar2000, it is a Swift app for macOS only, with no component system, equalizer or tag editor.

The 1.4.0 release is a Universal build for Apple silicon and Intel, notarized by Apple, and needs macOS 15.4 or later. Updates are checked against GitHub releases, and the automatic check can be turned off.

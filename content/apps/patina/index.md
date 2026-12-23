---
name: "Patina"
summary: "Plays video and music through mpv, with a Jellyfin library and an account-free YouTube section."
category: "Media"
tags:
  - "video-player"
  - "video"
  - "streaming"
  - "youtube"
  - "cross-platform"
alternativeTo:
  - "quicktime-player"
  - "infuse"
repository: "https://github.com/jzbz/patina"
website: "https://patina.video/"
license: "MIT"
licenseUrl: "https://github.com/jzbz/patina/blob/master/LICENSE"
download: "https://github.com/jzbz/patina/releases/latest"
freeDownload: true
macos: "11"
arch: "both"
notarized: true
homebrew: "jzbz/tap/patina"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/jzbz/patina"
  - "https://github.com/jzbz/patina/releases/tag/v0.2.1"
  - "https://patina.video/"
  - "https://github.com/jzbz/patina/blob/master/README.md"
  - "https://github.com/jzbz/patina/blob/master/docs/youtube.md"
  - "https://github.com/jzbz/patina/blob/master/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/jzbz/patina/blob/master/packaging/icons/patina-512.png", "credit": "Patina contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Open a film in Patina and the picture fills the window edge to edge, with a title bar and a floating controller that fade out together. Playback comes from mpv, so it accepts formats that QuickTime Player refuses.

The seek bar shows chapters, a loop range and a thumbnail as you hover. A sidebar holds the playlist, adds other files from the same folder and shows how far you got in each. Subtitles are found by name or by episode number across a season folder, and two tracks can be shown together.

- Quick settings change crop, rotation, speed, color, audio delay and a ten-band equalizer during playback.
- Music gets a mini player with the cover and compact controls.
- Key bindings use mpv's format, and binding files written for IINA work unchanged.
- The Jellyfin client browses your server, keeps your place there and skips intros the server has marked. Infuse also does this, but as closed-source software for Apple devices only.
- The YouTube section follows channels, searches and downloads without a Google account.

That last part has limits worth knowing. Requests still go from your address to Google when you open the section, and downloads run through yt-dlp, which YouTube's terms do not allow. Finding subtitles on OpenSubtitles.com needs your own API key.

Patina is young, and its README marks a few functions as untested, among them drag and drop and the macOS Now Playing controls. The Mac build is universal, signed and notarized, and runs on macOS 11 or later with mpv, yt-dlp and ffmpeg inside.

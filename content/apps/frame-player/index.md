---
name: "Frame Player"
summary: "Plays local video, links and magnet torrents through libmpv, casts to TVs and syncs playback with a friend."
category: "Media"
tags:
  - video-player
  - video
  - bittorrent
  - streaming
  - subtitles
  - yt-dlp
  - cross-platform
alternativeTo:
  - potplayer
  - quicktime-player
repository: "https://github.com/frameplayer/frame-player"
website: "https://frameplayer.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/frameplayer/frame-player/blob/main/LICENSE"
download: "https://github.com/frameplayer/frame-player/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "risenxxx/tap/frame-player"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/frameplayer/frame-player"
  - "https://github.com/frameplayer/frame-player/blob/main/LICENSE"
  - "https://github.com/frameplayer/frame-player/releases/tag/v1.52.0"
  - "https://github.com/risenxxx/homebrew-tap/blob/main/Casks/frame-player.rb"
  - "https://frameplayer.app"
  - "https://potplayer.tv/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/frameplayer/frame-player/releases/download/v1.52.0/FramePlayer_1.52.0_aarch64.dmg
    credit: risenxxx
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Frame Player opens a video file, a web link or a magnet link in one window and plays it with libmpv, the engine behind mpv and IINA. Decoding uses VideoToolbox on the Mac and handles 10-bit, HDR10, HLG and Dolby Vision profiles 5 and 8. The comma and full-stop keys step one frame back or forward.

Hover the seekbar to see a preview frame and the chapter name, and use the skip button to jump past openings, recaps and credits. Opening a file builds a queue from the rest of its folder.

- A magnet link becomes a playable queue that starts in seconds, fetching pieces around the playhead. Seeding is off by default.
- Links play through yt-dlp, and subtitles can be found on OpenSubtitles by file hash.
- A catalogue browses films and series with posters from TMDB. Its release list comes only from a Torznab indexer such as Jackett or Prowlarr that you add, and you can turn it off.
- Google Cast, DLNA and AirPlay send the file to a television, and the window becomes its remote.
- Watch together puts two players on one timeline with a six-character code.

PotPlayer is a Windows-only player with a similar list of playback controls. Frame Player brings that level of detail to the Mac, together with torrent streaming and casting. Version 1.52.0 needs macOS 15 or later and runs only on Apple silicon. It is signed with a Developer ID and notarized, and it installs its own signed updates.

---
name: "latte"
summary: "Menu bar downloader for video and audio from many websites, built on yt-dlp, with ffmpeg for merging formats."
category: "Internet"
tags:
  - downloads
  - video
  - audio
  - menu-bar
alternativeTo:
  - 4k-video-downloader
repository: "https://github.com/arinltte/latte"
website: "https://github.com/arinltte/latte"
license: "MIT"
licenseUrl: "https://github.com/arinltte/latte/blob/main/LICENSE"
download: "https://github.com/arinltte/latte/releases/latest"
macos: "14"
arch: both
notarized: false
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/arinltte/latte"
  - "https://github.com/arinltte/latte/blob/main/LICENSE"
  - "https://github.com/arinltte/latte/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/arinltte/latte/releases/download/v0.3.1/latte-macOS-v031.dmg
    credit: latte contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Paste one or more links into the menu bar panel, pick Video or Audio, and download without opening a browser tab or terminal. The app sets up its own local yt-dlp engine with no manual Python setup. Unlike 4K Video Downloader Plus, latte is open source under the MIT license.

- Batch-download playlists or multiple links on separate lines while the panel collapses in the background.
- Reorder preferred formats such as AV1, WebM, MKV, FLAC, and ALAC, and hide unused ones.
- Embed thumbnails, write metadata, and burn subtitles into finished files.
- Read cookies from Chrome, Firefox, Brave, or Edge Default Profiles for private or login-required media.
- Pin the window open, or press Escape or click outside to hide it.

You need macOS 14 or later. Installing ffmpeg via Homebrew is recommended for merging high-quality streams and converting audio. If Gatekeeper blocks the first launch, the README instructs running `xattr -rd com.apple.quarantine /Applications/latte.app`, which may need Full Disk Access for Terminal. Safari cookies are not supported, and private Facebook videos fail with a parse error. Private Instagram Stories still download, though no title displays beforehand.

Preferences, cache, and yt-dlp stay under `~/.latte/` and `~/Library/Preferences/com.arinltte.latte.plist`. Reading encrypted browser cookies may trigger a macOS password prompt. The developer says no usage data, download history, or telemetry leaves your Mac.

---
name: "MediaFetch"
summary: "Downloads online videos through a SwiftUI front end for yt-dlp with format choices, playlists, and FFmpeg conversion."
category: "Media"
tags:
  - video
  - yt-dlp
  - youtube
  - downloads
alternativeTo:
  - 4k-video-downloader
repository: "https://github.com/jyps1090013-stack/MediaFetch"
website: "https://github.com/jyps1090013-stack/MediaFetch"
license: "GPL-3.0"
licenseUrl: "https://github.com/jyps1090013-stack/MediaFetch/blob/main/LICENSE"
download: "https://github.com/jyps1090013-stack/MediaFetch/releases"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/jyps1090013-stack/MediaFetch"
  - "https://github.com/jyps1090013-stack/MediaFetch/blob/main/LICENSE"
  - "https://github.com/jyps1090013-stack/MediaFetch/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/jyps1090013-stack/MediaFetch/releases/download/v1.0.0/MediaFetch-macOS.ARM64.dmg"
    credit: "jyps1090013-stack"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Paste a YouTube or Bilibili link into MediaFetch to download video or audio through a SwiftUI window instead of Terminal commands. As an open-source alternative to 4K Video Downloader Plus, it publishes its code under GPL-3.0.

- Pick video quality, output format, audio-only downloads, or entire playlists using yt-dlp underneath.
- Use browser cookies or import a `cookies.txt` file for downloads that require them.
- Track task status, progress, speed, remaining time, and detailed logs while files download.
- Convert media files through FFmpeg from the same interface, and choose where downloaded files are saved.

MediaFetch requires yt-dlp and FFmpeg installed separately, which the README sets up through Homebrew, and you can edit their executable paths in Settings. The release download is an arm64 build for Apple silicon Macs. It is not notarized by Apple, so macOS may show a security warning on first launch. Building from source requires Xcode. The README reminds you to follow copyright laws and each website's terms when downloading content.

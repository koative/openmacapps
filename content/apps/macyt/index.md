---
name: "MacYT"
summary: "Wraps yt-dlp in a macOS window so you can inspect a video link, choose a format, and save video or audio."
category: "Media"
tags:
  - downloads
  - video
  - youtube
  - yt-dlp
alternativeTo:
  - 4k-video-downloader
repository: "https://github.com/sameerbajaj/MacYT"
website: "https://sameerbajaj.com/tools/macyt/"
license: "MIT"
licenseUrl: "https://github.com/sameerbajaj/MacYT/blob/main/LICENSE"
download: "https://github.com/sameerbajaj/MacYT/releases/latest"
macos: "15"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/sameerbajaj/MacYT"
  - "https://github.com/sameerbajaj/MacYT/blob/main/LICENSE"
  - "https://github.com/sameerbajaj/MacYT/releases"
  - "https://sameerbajaj.com/tools/macyt/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/sameerbajaj/MacYT/main/MacYT/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "MacYT contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Return after pasting a YouTube link, and MacYT pulls the video details into a window so you can pick a quality or switch to Audio mode. Studio lets you inspect links and choose formats, while Downloads tracks progress and saved files. Exports go to the folder shown in the sidebar, changeable in the options panel.

MacYT requires `yt-dlp` installed separately to work. Add `FFmpeg` if you want the best video quality, merged streams, or conversion to MP3 and M4A. You can install both with Homebrew.

It runs on Apple silicon and Intel Macs. On first launch, macOS may block it until you click Open Anyway in System Settings under Privacy & Security. To build from source, open `MacYT.xcodeproj` in Xcode and run the MacYT scheme. Unlike 4K Video Downloader Plus, MacYT is an MIT-licensed wrapper around `yt-dlp`.

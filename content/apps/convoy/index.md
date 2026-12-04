---
name: "Convoy"
summary: "Native download manager that splits files into parallel connections and takes downloads from browsers."
category: "Internet"
tags:
  - download-manager
  - downloads
  - browser
alternativeTo:
  - internet-download-manager
repository: "https://github.com/TheDynamicPunk/Convoy"
website: "https://thedynamicpunk.github.io"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/TheDynamicPunk/Convoy/blob/main/LICENSE"
download: "https://github.com/TheDynamicPunk/Convoy/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/TheDynamicPunk/Convoy"
  - "https://github.com/TheDynamicPunk/Convoy/blob/main/LICENSE"
  - "https://github.com/TheDynamicPunk/Convoy/releases"
  - "https://thedynamicpunk.github.io"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/TheDynamicPunk/Convoy/releases/download/v1.2.0/Convoy-1.2.0.dmg"
    credit: "Ashutosh Gupta"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
---

Convoy downloads each file over several connections at once, from one to sixteen, and can pause and resume transfers, including after you quit. Its browser extensions for Chromium and Firefox send downloads to the app and add a button over videos on a page. It also handles HLS and DASH video streams and, through yt-dlp, YouTube. It suits people who download large files or video and want a native alternative to the browser's own downloader.

It needs macOS 14 or later and runs on Apple silicon and Intel. Convoy is not notarized, so macOS asks you to approve it once under System Settings, Privacy & Security, with Open Anyway. Safari is not supported, and the README notes the Mac App Store does not allow apps in this category.

---
name: "Playback"
summary: "Simple video player for MP4 and WebM files that can cast them to Chromecast."
category: "Media"
tags:
  - video
  - video-player
  - cross-platform
repository: "https://github.com/mafintosh/playback"
website: "https://mafintosh.github.io/playback/"
license: "MIT"
licenseUrl: "https://github.com/mafintosh/playback/blob/master/LICENSE"
maintenance: "unmaintained"
maintenanceNote: "No release since December 2015 (checked November 2026)."
download: "https://github.com/mafintosh/playback/releases"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/mafintosh/playback"
  - "https://github.com/mafintosh/playback/blob/master/LICENSE"
  - "https://github.com/mafintosh/playback/releases"
  - "https://mafintosh.github.io/playback/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/mafintosh/playback/releases/download/v1.6.0/Playback.app.zip
    credit: Playback contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Open a local MP4 or WebM file and play it on your Mac, or send it to a Chromecast on your network. Playback is a small video player built with Electron and Node.js, and those two formats are all it lists.

The player can also open plain HTTP links. The 2015 build offers torrent, YouTube and IPFS links as well, but the tracker and gateway it relies on no longer answer, so treat those as unlikely to work. A torrent also shares the video with other people while you watch it.

The project is unmaintained. Version 1.6.0 from December 2015 is the last release, and the repository has not changed since November 2019. It still contains the Electron version of its time, which no longer receives security fixes. Use it for files you trust.

The Mac build is a zipped app on the releases page. The README lists OS X and Windows as supported and gives no macOS version or chip requirements.

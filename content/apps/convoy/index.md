---
name: "Convoy"
summary: "Splits downloads across parallel connections, handles video streams and torrents, and integrates with browsers."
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
verified: "2026-12-24"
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

When you pull large files, video streams, or torrents off the web, Convoy splits files across parallel connections and resumes them after a quit. It is inspired by Internet Download Manager and licensed under GPL-3.0-or-later.

- Downloads use 1 to 16 connections at once, falling back to one if the server lacks range support.
- Chromium and Firefox extensions intercept downloads, pass page cookies for logged-in sites, and add video download buttons.
- HLS and DASH streams merge separate audio and video with AVFoundation; YouTube uses yt-dlp and torrents use rqbit, installed on request.
- Rules sort non-torrent files into folders by type or site; the queue filters transfers, and Storage cleanup in Settings clears leftover files.
- Your Mac stays awake during active downloads by default, including torrents still searching for peers.

Convoy runs on macOS 14 or later for Apple silicon and Intel, and the Firefox extension needs Firefox 140 or later. Safari is not supported. Update checks run at launch and every six hours, though you can disable them in Settings. Because the app is not notarized, approve the first launch with Open Anyway under System Settings, Privacy and Security. While downloading a torrent, peers see your IP address; seeding stops by default once finished.

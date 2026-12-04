---
name: "MacGet"
summary: "Downloads files over many parallel connections, learns how many each host allows, and also fetches torrents and ebooks."
category: "Internet"
tags:
  - download-manager
  - downloads
  - bittorrent
  - swiftui
alternativeTo:
  - internet-download-manager
repository: "https://github.com/Suryansh-Codes2209/Macget"
website: "https://macget.suryansh.work"
license: "MIT"
licenseUrl: "https://github.com/Suryansh-Codes2209/Macget/blob/main/LICENSE"
download: "https://github.com/Suryansh-Codes2209/Macget/releases/latest"
macos: "26.4"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "suryansh-codes2209/macget/macget"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Suryansh-Codes2209/Macget"
  - "https://github.com/Suryansh-Codes2209/Macget/blob/main/LICENSE"
  - "https://github.com/Suryansh-Codes2209/Macget/releases/tag/v1.4.0"
  - "https://macget.suryansh.work"
  - "https://github.com/Suryansh-Codes2209/homebrew-macget/blob/main/Casks/macget.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Suryansh-Codes2209/Macget/blob/main/Macget/Assets.xcassets/AppIcon.appiconset/icon_256x256@2x.png
    credit: MacGet contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MacGet speeds up large downloads by fetching each file in up to 16 parallel pieces. Paste a link, drop one on the window or let the clipboard watcher catch it, and the file joins a queue that you can pause, resume or cancel. The queue and each download's state survive quitting the app.

Many servers now treat a burst of connections as abuse and cut them off. MacGet watches for that: when several pieces fail without progress, it halves its connections for that host and remembers the limit for next time. Workers start a moment apart, permanent errors stop at once, and temporary ones are retried with a growing delay. While anything downloads, MacGet keeps App Nap from slowing it in the background.

- Torrents and magnet links share the same queue. The feature is off by default, and seeding stops at a ratio and time you set.
- Built-in catalogues for Project Gutenberg and the Internet Archive, plus any OPDS feed such as a Calibre server.
- Connection counts can change while a download runs.

Internet Download Manager splits and queues downloads on Windows. MacGet does that on the Mac, adds the per-host limits it learns, and has a browser extension of its own.

MacGet needs macOS 26.4 or later on Apple silicon. The download is not notarized, so the first launch has to be allowed in Privacy & Security; updates then arrive through Sparkle. The Homebrew tap's cask removes the quarantine flag during install.

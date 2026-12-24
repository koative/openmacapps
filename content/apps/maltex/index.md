---
name: "Maltex"
summary: "Manages HTTP, FTP, BitTorrent, and magnet downloads in a SwiftUI Mac app built on the aria2 engine."
category: "Internet"
tags:
  - download-manager
  - bittorrent
  - downloads
  - aria2
repository: "https://github.com/SteveShi/Maltex"
website: "https://github.com/SteveShi/Maltex"
license: "MIT"
licenseUrl: "https://github.com/SteveShi/Maltex/blob/main/LICENSE"
download: "https://github.com/SteveShi/Maltex/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/SteveShi/Maltex"
  - "https://github.com/SteveShi/Maltex/blob/main/LICENSE"
  - "https://github.com/SteveShi/Maltex/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/SteveShi/Maltex/releases/download/v1.2.2/Maltex-1.2.2-universal.dmg"
    credit: "SteveShi"
    license: "MIT; upstream app icon, trademarks retained"
---

Queue HTTP, FTP, BitTorrent, or magnet downloads from the main window or capture them straight from Safari. Maltex pairs a SwiftUI interface with the bundled `aria2` engine and tracks live speeds in the menu bar.

Search tasks by name or save folder, use hover actions to pause, resume, or reveal files in Finder, and check combined rates in the bottom status bar. Open the Inspector with Command+I for single-task details or batch actions on multi-selections.

- Optional `aria2-next` engine adds ED2K and Thunder links, decimal speed limits, share-only seeding control, and magnet or ED2K link copying.
- Automatic fallback switches back to standard `aria2` if `aria2-next` fails to start.
- Safari Web Extension captures browser downloads and sends them to Maltex.
- Menu bar extra shows real-time speeds and manages active tasks.

Maltex needs macOS 14 or later on Apple silicon or Intel. The project is in active development, and building from source requires Xcode 15 or later plus XcodeGen. Logs and config files live under `~/Library/Application Support/Maltex`. Maltex's own code is MIT-licensed, while bundled `aria2` and `aria2-next` are GPLv2. macOS blocks the first launch because the app is not notarized; you can allow it in System Settings.

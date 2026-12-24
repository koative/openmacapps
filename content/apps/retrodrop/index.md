---
name: "RetroDrop"
summary: "Moves photos and videos between old iPhones and a Mac over local Wi-Fi without iCloud, cables, or the internet."
category: "Utilities"
tags:
  - menu-bar
  - file-transfer
  - ios
  - wi-fi
repository: "https://github.com/samir-bujawdeh/RetroDrop"
website: "https://samir-bujawdeh.github.io/RetroDrop/"
license: "MIT"
licenseUrl: "https://github.com/samir-bujawdeh/RetroDrop/blob/main/LICENSE"
download: "https://github.com/samir-bujawdeh/RetroDrop/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/samir-bujawdeh/RetroDrop"
  - "https://github.com/samir-bujawdeh/RetroDrop/blob/main/LICENSE"
  - "https://github.com/samir-bujawdeh/RetroDrop/releases/latest"
  - "https://samir-bujawdeh.github.io/RetroDrop/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/samir-bujawdeh/RetroDrop/main/Resources/AppIcon.icns"
    credit: "The RetroDrop authors"
    license: "MIT; upstream app icon, trademarks retained"
---

Start a local server from the menu bar to pull photos and videos off old iPhones over Wi-Fi without iCloud or cables. Phones on iOS 6 through iOS 10 upload in Safari, while iOS 5 and earlier use a local mail route.

RetroDrop works both ways. Drop files on the menu bar icon to send them back to the phone. It converts HEIC, PNG, and RAW photos to JPEGs under 2 megapixels and 4K or HEVC video to 640x480 H.264 with AAC audio.

- Files save to `Pictures/RetroDrop` with timestamps so repeated `image.jpg` names never overwrite.
- A menu thumbnail grid lets you drag items out or double-click to open them.
- If port 8765 is busy, RetroDrop picks and remembers the next free port; Mail uses ports 25 and 110.
- Transfer tests cover iOS 6 Safari and iOS 5 Mail; iOS 3 and 4 Mail and iOS 5 video saving remain unconfirmed.

RetroDrop needs macOS 14 or later on Apple silicon or Intel, with both devices on the same Wi-Fi. The app is unnotarized. Allow the first launch in System Settings under Privacy & Security, or build from source. Connections use plain HTTP and mail protocols with no password, so anyone on your Wi-Fi can upload while running, and you should avoid public networks. The developer states it never connects to the internet or collects data.

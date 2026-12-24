---
name: "NotchMore"
summary: "Notch-area panel bundling clipboard history, media controls, a file shelf, window switching and Dock previews."
category: "Utilities"
tags:
  - notch
  - clipboard
  - media-controls
  - app-switcher
repository: "https://github.com/Codseus/NotchMore"
website: "https://codseus.github.io/NotchMore/"
license: "GPL-3.0"
licenseUrl: "https://github.com/Codseus/NotchMore/blob/main/LICENSE"
download: "https://github.com/Codseus/NotchMore/releases"
macos: "15.4"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Codseus/NotchMore"
  - "https://github.com/Codseus/NotchMore/blob/main/LICENSE"
  - "https://github.com/Codseus/NotchMore/releases/tag/1.3.0"
  - "https://codseus.github.io/NotchMore/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Codseus/NotchMore/main/NotchMore/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "NotchMore contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

When you want media controls, a clipboard manager, a file shelf, and window previews without running separate utilities, NotchMore packs them into a panel around the notch. Every tool is optional and can be turned on or off individually.

It works on Macs with or without a physical notch, and you can adjust the trigger zone and hover delay. The prebuilt release is signed and notarized.

- Clipboard history keeps text, images, and files with pinned items, full previews, plain-text paste, and image OCR.
- A file shelf handles multi-select, path copying, sharing, and drop targets for AirDrop and LocalSend.
- The window switcher and Dock previews show open apps, and Dock previews include close, minimize, maximize, and quit controls.
- Input and Finder tools add Command+X and Command+V file cut and paste, separate mouse and trackpad scroll directions, three-finger middle click, and no-delay Caps Lock.

NotchMore needs macOS 15.4 or later. It asks for permissions only when you turn on a feature that needs them: Accessibility, Input Monitoring, Screen Recording, Camera for the mirror, and Local Network for LocalSend. It also checks for updates automatically through Sparkle.

---
name: "MacQoL"
summary: "Combines window snapping, clipboard history, text recognition, a drop shelf and a ruler in one menu."
category: "Utilities"
tags:
  - menu-bar
  - window-management
  - clipboard-manager
  - ocr
  - keep-awake
  - productivity
alternativeTo:
  - magnet
  - paste
repository: "https://github.com/ThiloICNS/MacQoL"
website: "https://thiloicns.github.io/MacQoL/"
license: "MIT"
licenseUrl: "https://github.com/ThiloICNS/MacQoL/blob/main/LICENSE"
download: "https://github.com/ThiloICNS/MacQoL/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/ThiloICNS/MacQoL"
  - "https://github.com/ThiloICNS/MacQoL/blob/main/LICENSE"
  - "https://github.com/ThiloICNS/MacQoL/releases/tag/v1.0.2"
  - "https://thiloicns.github.io/MacQoL/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ThiloICNS/MacQoL/blob/main/Resources/AppIcon.icns
    credit: MacQoL contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MacQoL puts the small tools many people add to a new Mac behind one menu bar icon. The idea comes from PowerToys on Windows, and each part can be switched on or off by itself.

- Windows snap to halves, thirds and quarters by dragging or with shortcuts. Layouts can be saved and applied when a display is connected.
- Clipboard history opens with Control+Option+V and holds the last 80 texts, images and files, plus anything you pin.
- Shift+Command+2 reads text or a QR code from any part of the screen.
- Captures can float above other windows, and a live one keeps updating on macOS 14 or later.
- A shelf holds files while you drag them elsewhere.
- A color picker, screen ruler, scratchpad, keep awake timer and smoother mouse scrolling complete the set.

Magnet handles window snapping and nothing else. Paste keeps a longer history and syncs it between Macs, which MacQoL does not do. There is also no annotation and no screen recording.

The app contains no network code, so there is no automatic update check either. Concealed clipboard entries, such as those from password managers, are skipped. The newest texts are stored in a file that only your user account can read.

Snapping and pasting need Accessibility, which macOS 27.3 calls System & App Protection Override. Text recognition and captures need Screen Recording. Version 1.0.2 is a universal build for Apple silicon and Intel with macOS 13 or later. It is signed with the author's own certificate and not notarized, so macOS blocks it until you approve it.

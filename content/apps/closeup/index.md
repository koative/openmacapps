---
name: "CloseUp"
summary: "Adds close, minimize, maximize, hide and quit controls to each window in Mission Control, with keyboard shortcuts."
category: "Utilities"
tags:
  - window-management
  - keyboard-shortcuts
  - mission-control
repository: "https://github.com/oomol-lab/CloseUp"
website: "https://github.com/oomol-lab/CloseUp"
license: "GPL-3.0"
licenseUrl: "https://github.com/oomol-lab/CloseUp/blob/main/LICENSE"
download: "https://github.com/oomol-lab/CloseUp/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/oomol-lab/CloseUp"
  - "https://github.com/oomol-lab/CloseUp/blob/main/LICENSE"
  - "https://github.com/oomol-lab/CloseUp/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/oomol-lab/CloseUp/main/Sources/CloseUp/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "CloseUp contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Point at any window thumbnail in Mission Control to close, minimize, or maximize it, or to hide or quit its app. Mission Control stays open after each action, so you can act on another window right away.

You can also middle-click a thumbnail to close it, or press keyboard shortcuts while Mission Control is open. Command+W, Command+M, Command+F, Command+H, and Command+Q target the window under the pointer. Option+Command+W and Option+Command+M close or minimize every window of that app, including ones on other desktops, while Option+Command+H hides every other app. In Settings, you choose which buttons appear, change the shortcuts, turn off middle-click, switch the interface language, or join the beta update channel. CloseUp also supports windows that draw their own traffic light buttons.

CloseUp requires macOS 14 or later, with separate arm64 builds for Apple silicon and x86_64 builds for Intel Macs. Grant Accessibility permission from Settings so it can find and press window buttons; it does not record your screen. The README notes that CloseUp relies on private Mission Control APIs. The download is signed and notarized by Apple.

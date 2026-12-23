---
name: "QLaunch"
summary: "Launchpad-style app grid for macOS, drawn with Metal, with pinyin search and smooth page transitions."
category: "Utilities"
tags:
  - launcher
  - customization
  - native
alternativeTo:
  - launchpad
repository: "https://github.com/qzrzz/QLaunch"
website: "https://qzrzz.com/QLaunch/"
license: "GPL-3.0"
licenseUrl: "https://github.com/qzrzz/QLaunch/blob/main/LICENSE"
download: "https://github.com/qzrzz/QLaunch/releases/latest"
macos: "14"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
sources:
  - "https://github.com/qzrzz/QLaunch"
  - "https://github.com/qzrzz/QLaunch/blob/main/LICENSE"
  - "https://github.com/qzrzz/QLaunch/releases"
  - "https://qzrzz.com/QLaunch/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/qzrzz/QLaunch/releases/download/v1.0.29/QLaunch-1.0.29.dmg
    credit: QLaunch contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

QLaunch shows your installed apps as a full-screen grid, a replacement for the Launchpad view that its website says Apple dropped in macOS 26. It draws icons with Metal, targets animations up to 120 Hz, searches with Pinyin so Chinese-language users can type without switching input methods, and offers an infinite-canvas layout. It suits people who want the classic app grid to look sharp and respond quickly.

The README does not state a minimum macOS version for the release; it names the macOS 14+ SDK for building from source. Notarization is not stated in the README or the release notes. The high-quality icon mode uses more than three times the memory of the performance mode, so the app also offers a performance mode and a low-memory mode. The README and website are in Chinese.

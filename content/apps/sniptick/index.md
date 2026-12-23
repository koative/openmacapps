---
name: "SnipTick"
summary: "Captures a region or window, then lets you mark it up, hide details, pin it or copy its text."
category: "Utilities"
tags:
  - screenshots
  - screenshot-tool
  - annotation
  - ocr
  - menu-bar
alternativeTo:
  - snipaste
  - cleanshot
repository: "https://github.com/SoaringLabs/SnipTick"
website: "https://sniptick.soaring-labs.com"
license: "MIT"
licenseUrl: "https://github.com/SoaringLabs/SnipTick/blob/main/LICENSE"
download: "https://github.com/SoaringLabs/SnipTick/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: true
homebrew: soaringlabs/tap/sniptick
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/SoaringLabs/SnipTick"
  - "https://github.com/SoaringLabs/SnipTick/blob/main/LICENSE"
  - "https://github.com/SoaringLabs/SnipTick/releases/tag/v0.6.0"
  - "https://sniptick.soaring-labs.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/SoaringLabs/SnipTick/blob/main/assets/AppIcon.icns
    credit: SnipTick contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

SnipTick freezes the screen when you press Option+Shift+4, so a menu or tooltip stays in place while you frame it. Drag over an area or click a window, add what you need and press Return. The full-size image is then on the clipboard.

- Rectangles, ellipses and text are drawn inside the selection, and each tool remembers its last style.
- Redaction covers details with a mosaic or a solid block. Text recognition on the Mac suggests what to hide, and you check the result.
- A preview card can be copied again, saved as PNG or dragged into another app.
- Pins keep a capture floating above other windows for comparison. Resize one with the scroll wheel or a pinch.
- Recent Captures holds the images of the current day and is emptied at midnight.
- Text can be extracted in English and Simplified Chinese.

The set of tools is small on purpose. CleanShot X adds scrolling captures and screen recording, which SnipTick leaves out. Snipaste is closer in spirit, with its frozen screen and pinned images, but its source is not published.

Anything you want to keep past midnight should be saved, because the daily history is temporary. Pins survive that cleanup and disappear when you quit.

Screen Recording permission is requested at the first capture. Version 0.6.0 is a universal build for Apple silicon and Intel, notarized by Apple, and needs macOS 13 or later. The Homebrew cask asks for macOS 14, so use the disk image on macOS 13.

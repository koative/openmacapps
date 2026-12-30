---
name: Tender
summary: Turns an Android phone into a second display for the Mac that you can also touch.
category: Utilities
tags:
  - second-display
  - android
  - screen-sharing
  - menu-bar
repository: https://github.com/seeeeeeong/tender
website: https://github.com/seeeeeeong/tender
license: MIT
licenseUrl: https://github.com/seeeeeeong/tender/blob/main/LICENSE
download: https://github.com/seeeeeeong/tender/releases/latest
freeDownload: true
macos: '14'
arch: apple-silicon
alternativeTo:
  - duet-display
featured: false
added: '2026-12-30'
verified: '2026-12-30'
sources:
  - https://github.com/seeeeeeong/tender
  - https://github.com/seeeeeeong/tender/blob/400c7d3b9fd6da59fa30067c637208bb82b735b6/README.md
  - https://github.com/seeeeeeong/tender/blob/main/LICENSE
  - https://github.com/seeeeeeong/tender/releases/tag/v0.1.0
assets:
  - path: ./assets/overview.webp
    source: https://github.com/seeeeeeong/tender/blob/400c7d3b9fd6da59fa30067c637208bb82b735b6/.github/readme/hero.png
    credit: seeeeeeong
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/seeeeeeong/tender/blob/400c7d3b9fd6da59fa30067c637208bb82b735b6/mac/packaging/AppIcon.icns
    credit: seeeeeeong
    license: MIT; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/overview.webp
    alt: Tender's menu on the Mac with Extend and Mirror, beside a phone showing two Mac windows.
    source: https://github.com/seeeeeeong/tender/blob/400c7d3b9fd6da59fa30067c637208bb82b735b6/.github/readme/hero.png
    credit: seeeeeeong
icon: ./assets/icon.png
---

Press Control-Option-Command and the right arrow, and the window you are using moves to your Android phone. Tender adds a virtual display to the Mac and streams it to the phone. There you can tap, drag, scroll with two fingers and pinch to zoom. It can also mirror the Mac's own screen.

You pair the two once with a QR code. After that the Mac finds the phone by itself. The stream is encrypted and goes straight to the paired phone, with no server in between.

Duet Display also works with iPads, iPhones and Windows PCs, while Tender only connects a Mac to an Android phone. Tender has no account, and its code is open.

It is very young, with a first release in December 2026. Before you try it:

- It has been tested with one phone, a Galaxy Z Fold 8, on macOS 26.
- It creates the display through a private macOS call, so a system update can break it.
- On a poor connection the picture stops for a moment instead of skipping ahead.

Tender needs macOS 14 or later on Apple silicon, plus its Android app from the same release page. That app needs Android 11 or later, and Google Play services for the QR scanner. The Mac asks for Screen Recording and Accessibility. The developer says the Mac app is signed and notarized.

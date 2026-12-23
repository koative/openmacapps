---
name: "mac2imgur"
summary: "Menu bar app that uploads new screenshots and dropped images to Imgur and copies the link to the clipboard."
category: "Utilities"
tags:
  - screenshots
  - sharing
  - menu-bar
alternativeTo:
  - gyazo
repository: "https://github.com/mileswd/mac2imgur"
website: "https://github.com/mileswd/mac2imgur"
license: "GPL-3.0"
licenseUrl: "https://github.com/mileswd/mac2imgur/blob/master/LICENSE"
download: "https://github.com/mileswd/mac2imgur/releases/latest"
arch: intel
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/mileswd/mac2imgur"
  - "https://github.com/mileswd/mac2imgur/blob/master/LICENSE"
  - "https://github.com/mileswd/mac2imgur/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/mileswd/mac2imgur/blob/master/mac2imgur/Assets.xcassets/AppIcon.appiconset/1024x1024.png"
    credit: "Miles Wood and mac2imgur contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
maintenance: "unmaintained"
maintenanceNote: "The README says the project is not actively maintained and the last release is from March 2018, as of 6 November 2026."
---

mac2imgur watches for new macOS screenshots and uploads each one to Imgur. It then copies the direct link to the clipboard and sends a notification. You can also drop images on the status bar icon or choose Upload Images from its menu. Settings cover launch at login, deleting screenshots after upload, asking before each upload, and downscaling Retina captures. Gyazo takes the capture itself and stores it in its own online library, while mac2imgur leaves that to the macOS shortcuts and uploads to Imgur. It suits people who often share screenshots as Imgur links.

The bundle is signed with a Developer ID and notarized, its minimum is macOS 10.9, and the executable is x86_64 only. The project is not affiliated with Imgur LLC, and its code is GPL-3.0 licensed.

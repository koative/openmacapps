---
name: "mac2imgur"
summary: "Uploads new macOS screenshots and dropped images to Imgur, then copies the direct link to your clipboard."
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
macos: "10.9"
arch: intel
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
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

Press Command-Shift-3, Command-Shift-4, or Command-Shift-4-Space. mac2imgur detects the new macOS screenshot, uploads it to Imgur, sends a notification, and copies the direct image link to your clipboard.

You can also upload existing files manually by dragging images onto the status bar icon or choosing Upload Images from its menu. Unlike Gyazo, mac2imgur is open source under the GPL-3.0 license and sends captures straight to Imgur.

- Launch at login: starts mac2imgur automatically when you sign in.
- Confirmation prompt: asks before uploading screenshots and lets you cancel or proceed.
- Delete after upload: moves the original screenshot file to the Trash after an upload attempt.
- Downscale from Retina: shrinks high-resolution screenshots before sending them out.

This project is no longer actively maintained. The last release was in 2018, and the last push was in 2019. mac2imgur targets Intel Macs only and requires macOS 10.9 or later, or macOS 10.10 for status-bar drag and drop. Every upload leaves your Mac for Imgur, a third-party service unrelated to the project, though you can pause screenshot detection or clear the clipboard during uploads in preferences. The build is notarized, so macOS opens it normally.

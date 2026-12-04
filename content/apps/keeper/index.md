---
name: "Keeper"
summary: "Keyboard-driven photo culling: flag blurry or badly exposed shots, delete misses, send keepers to Apple Photos."
category: "Media"
tags:
  - photography
  - photo-culling
  - keyboard-shortcuts
  - photos
alternativeTo:
  - photo-mechanic
repository: "https://github.com/HMDRAMS-DEV/keeper"
website: "https://keeper.ramihmd.com"
license: "MIT"
licenseUrl: "https://github.com/HMDRAMS-DEV/keeper/blob/main/LICENSE"
download: "https://github.com/HMDRAMS-DEV/keeper/releases/latest"
macos: "15"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/HMDRAMS-DEV/keeper"
  - "https://github.com/HMDRAMS-DEV/keeper/blob/main/LICENSE"
  - "https://github.com/HMDRAMS-DEV/keeper/releases"
  - "https://keeper.ramihmd.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/HMDRAMS-DEV/keeper/main/Keeper/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Rami Alhamad"
    license: "MIT; upstream app icon, trademarks retained"
---

Keeper is a Mac app for going through a memory card or folder of photos with the keyboard. It reads each photo once, flags shots that look blurry, too dark, too bright or weak, and lets you delete the misses to the Trash, with their RAW files, and undo the last delete. Keepers can be added to the Photos library or to a new album. It is for photographers who need to sort a memory card quickly.

It requires macOS 15 or later. The release is signed with a Developer ID and notarized by Apple. The quality checks run on your Mac, and the README says their thresholds were set on a small sample of JPEGs, so they may need recalibrating for your own camera. Apple does not let apps create Shared Albums, so you must share an album from Photos yourself.

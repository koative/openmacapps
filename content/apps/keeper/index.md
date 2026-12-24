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
verified: "2026-12-24"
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

Press `⌘O` to open a memory card or folder, let Keeper read each image once, and step through the shoot with the arrow keys. Zoom to 100% with `Z` or space, press `F` to isolate flagged shots, and select runs with Shift and the left or right arrow keys.

- Caching stores a 2560 px preview, a thumbnail, and quality results in `~/Library/Caches/com.ramihmd.keeper`, clearing previews unopened for 14 days.
- Matching RAW and JPEG files group as one shot showing the JPEG; delete and Photos import act on both.
- Delete moves files to the Trash, freeing card space right away, and `⌘Z` restores the last delete.
- Rotate edits only the orientation tag on JPEG, HEIC, PNG, and TIFF; RAW turns show in Keeper only.
- `P` sends selections to Apple Photos and `⇧P` creates a new album, though Apple blocks apps from creating Shared Albums.

All quality checks run on your Mac, and nothing leaves it. Keeper flags blurry, dark, bright, and low-scoring shots using a 4 x 4 grid sharpness check, brightness clipping, and Apple's on-device Vision score. Because thresholds came from 59 Sigma BF JPEGs and blurred copies, you can recalibrate them via the test command.

Keeper requires macOS 15 or later and runs unsandboxed so it can move files on any card, which keeps it off the Mac App Store. Building from source needs Xcode 16 or later and XcodeGen. Unlike Photo Mechanic, Keeper can be built from source. The build is notarized, so macOS opens it normally.

---
name: "Imagin RAW"
summary: "Browses, culls and organizes RAW photos on a Mac, with XMP ratings and Spotlight-backed search."
category: "Media"
tags:
  - photography
  - photo-library
  - search
alternativeTo:
  - photo-mechanic
  - adobe-bridge
repository: "https://github.com/cristibaluta/Imagin-Raw"
website: "https://github.com/cristibaluta/Imagin-Raw"
license: "MIT"
licenseUrl: "https://github.com/cristibaluta/Imagin-Raw/blob/main/LICENSE"
download: "https://github.com/cristibaluta/Imagin-Raw/releases/latest"
macos: "14.6"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/cristibaluta/Imagin-Raw"
  - "https://github.com/cristibaluta/Imagin-Raw/blob/main/LICENSE"
  - "https://github.com/cristibaluta/Imagin-Raw/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/cristibaluta/Imagin-Raw/main/Imagin%20Raw/Assets.xcassets/AppIcon.appiconset/M-iOS-Default-1024x1024%401x.png"
    credit: "Cristian Baluta"
    license: "MIT; upstream app icon, trademarks retained"
---

Open a folder on your Mac, an external drive, or an SD card to cull RAW photos without importing them into a managed library. Real-time monitoring reflects new or deleted files right away, covering macOS-supported images and RAW formats plus SVG and Affinity files. Unlike Adobe Bridge, you can eject external drives without restarting unless a video is selected.

- Writes star ratings and color labels to XMP sidecars for RAW files, or embeds them in JPEG and HEIC without re-encoding.
- Hides the JPEG half of RAW+JPEG pairs in the grid and offers a review mode for near-duplicate burst shots.
- Copies cards into date-based folders during ingest, with optional backup to a second destination.
- Exports offline PDF proofing sheets that clients check off, then imports them back to filter favorites.
- Searches files and folders through Spotlight and offers shortcuts for rating, labeling, filtering, and undoing trash moves.

Rejection labels last only for the current session and reset when you change folders. Another limit is preview rendering: the app displays the camera's embedded JPEG inside RAW files rather than Camera Raw edits. It requires macOS 14.6 or later on Apple silicon or Intel. The download is signed and notarized by Apple.

The GitHub release never checks for or installs updates. You can buy the same app on the Mac App Store for automatic updates, or compile it from source.

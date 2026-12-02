---
name: "GoClean"
summary: "Maps disk usage as clickable rings, then finds app leftovers, developer caches, large media and duplicate files to clean up."
category: "Utilities"
tags:
  - disk-usage
  - cleanup
  - uninstaller
  - storage
  - duplicate-finder
alternativeTo:
  - daisydisk
  - cleanmymac
repository: "https://github.com/codzze/goclean"
website: "https://codzze.github.io/goclean/"
license: "MIT"
licenseUrl: "https://github.com/codzze/goclean/blob/main/LICENSE"
download: "https://github.com/codzze/goclean/releases/latest"
macos: "15"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-02"
verified: "2026-12-02"
icon: "./assets/icon.png"
screenshots:
  - src: "./assets/screenshot-overview.png"
    alt: "The GoClean overview with a storage volume card and six cleanup modules showing reclaimable sizes."
    source: "https://github.com/codzze/goclean/blob/main/docs/screenshots/app-overview.png"
    credit: "GoClean contributors"
  - src: "./assets/screenshot-disk-map.png"
    alt: "The Disk Map view with a multi-ring orbital chart beside a list of top-level folders and their sizes."
    source: "https://github.com/codzze/goclean/blob/main/docs/screenshots/app-disk-map.png"
    credit: "GoClean contributors"
  - src: "./assets/screenshot-duplicates.png"
    alt: "The Duplicate Files view while a scan verifies SHA-256 checksums, with a minimum size filter."
    source: "https://github.com/codzze/goclean/blob/main/docs/screenshots/app-duplicates.png"
    credit: "GoClean contributors"
sources:
  - "https://github.com/codzze/goclean"
  - "https://github.com/codzze/goclean/blob/main/LICENSE"
  - "https://github.com/codzze/goclean/releases/latest"
  - "https://codzze.github.io/goclean/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/codzze/goclean/releases/download/v1.0.0/GoClean-1.0.0-macOS.zip
    credit: GoClean contributors
    license: MIT
  - path: "./assets/screenshot-overview.png"
    source: "https://github.com/codzze/goclean/blob/main/docs/screenshots/app-overview.png"
    credit: "GoClean contributors"
    license: "MIT"
  - path: "./assets/screenshot-disk-map.png"
    source: "https://github.com/codzze/goclean/blob/main/docs/screenshots/app-disk-map.png"
    credit: "GoClean contributors"
    license: "MIT"
  - path: "./assets/screenshot-duplicates.png"
    source: "https://github.com/codzze/goclean/blob/main/docs/screenshots/app-duplicates.png"
    credit: "GoClean contributors"
    license: "MIT"
---

Start a scan of your home folder or the whole disk and GoClean draws the result as concentric rings you click to drill into, next to a list of what takes the space. Treemap and tree list views show the same scan.

The sidebar adds separate cleanup modules:

- Orphaned app data: leftovers in `~/Library` from apps you already removed.
- Dev and app caches: `node_modules`, Xcode DerivedData, Rust `target` folders and package manager caches.
- Dump and system junk: crash reports, old installers and bulky logs.
- Large videos and media, with Quick Look previews.
- Duplicate files, matched by size, then a partial hash, then a full SHA-256, with APFS hard links skipped.

The Applications view lists apps installed from the Mac App Store, Homebrew or a direct download, plus command line tools. It removes them together with their Library files. Every item carries a Safe, Review or Danger badge.

Items you select wait in a collector tray at the bottom of the window. They go to the Trash by default, and permanent erase asks for confirmation. A built-in list of protected paths blocks system folders.

DaisyDisk also shows disk use as a ring chart. GoClean adds app removal and cache cleanup in the same window, and its source is open. CleanMyMac covers similar cleanup but is closed source.

The release is a universal build for macOS 15 or later. It is ad-hoc signed and not notarized, so on first launch you right-click the app and choose Open. Full Disk Access is optional, but without it protected folders stay out of the scan.

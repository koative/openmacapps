---
name: "SpaceMap"
summary: "Shows which folders and files take the most space on your Mac, as a zoomable map of nested rectangles."
category: "Utilities"
tags:
  - storage
  - disk-usage
  - visualization
alternativeTo:
  - daisydisk
repository: "https://github.com/renkagod/spacemap"
website: "https://github.com/renkagod/spacemap"
license: "MIT"
licenseUrl: "https://github.com/renkagod/spacemap/blob/main/LICENSE"
download: "https://github.com/renkagod/spacemap/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/renkagod/spacemap"
  - "https://github.com/renkagod/spacemap/blob/main/LICENSE"
  - "https://github.com/renkagod/spacemap/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/renkagod/spacemap/main/Resources/AppIcon.png"
    credit: "renkagod"
    license: "MIT; upstream app icon, trademarks retained"
---

Drop a folder onto SpaceMap's window or Dock icon to scan your storage as a nested map of rectangles sized by disk usage. Color identifies file types, and the map fills in while scanning runs across all CPU cores. Apps, Photos libraries, and other packages appear as single blocks.

- Zoom into folders with a double-click or pinch, and step back up with Esc, ⌘↑, a swipe, or the mouse back button.
- Inspect the current folder's contents, largest files, and type breakdown in the sidebar; clicking a type in the legend dims everything else.
- Measure sizes either as allocated disk blocks matching `du` or as summed file lengths like Finder, with hard links counted once and symlinks skipped.
- Open files, reveal them in Finder, copy paths, rescan folders, or move items to the Trash from the right-click menu.
- Switch between English and Russian under SpaceMap, Language, or add translation files without rebuilding.

SpaceMap requires macOS 13 or later and runs on both Apple silicon and Intel Macs. Scanning Mail, Messages, and system folders requires Full Disk Access in System Settings; without it, those folders still appear as inaccessible.

The app is unsigned, so macOS blocks the first launch. Allow it in System Settings under Privacy & Security, or run xattr in Terminal. Unlike DaisyDisk, SpaceMap is open source. It uses only system frameworks with no third-party dependencies, and building from source requires Swift 5.9 or later.

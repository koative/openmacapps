---
name: "MangoDisk"
summary: "A disk cleaner and space analyzer that also finds duplicates, uninstalls apps and manages startup items."
category: "Utilities"
tags:
  - cleanup
  - disk-usage
  - uninstaller
  - storage
  - cross-platform
  - disk-cleaner
alternativeTo:
  - cleanmymac
  - appcleaner
  - daisydisk
  - ccleaner
repository: https://github.com/harry0703/MangoDisk
website: https://mangodisk.app
license: "GPL-3.0"
licenseUrl: https://github.com/harry0703/MangoDisk/blob/main/LICENSE
download: https://github.com/harry0703/MangoDisk/releases
macos: "12.5"
arch: both
freeDownload: true
homebrew: "mangodisk"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/harry0703/MangoDisk
  - https://github.com/harry0703/MangoDisk/blob/main/LICENSE
  - https://github.com/harry0703/MangoDisk/releases
  - https://formulae.brew.sh/cask/mangodisk
  - https://mangodisk.app/download
  - https://mangodisk.app/privacy
  - https://mangodisk.app/supporter
  - https://github.com/harry0703/MangoDisk/blob/main/README.md
  - https://daisydiskapp.com/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/harry0703/MangoDisk/main/src-tauri/icons/icon.icns
    credit: "harry0703 and MangoDisk contributors"
    license: "GPL-3.0 repository asset; MangoDisk name and logo retained by the project"
---

MangoDisk scans your Mac for things you can delete and shows how much space each group would free before anything is removed. Accept the recommended items or go through them one by one.

- Deep cleanup covers app and browser caches, Xcode and package-manager data, container caches, project build folders and local AI models.
- Large files and exact duplicates have their own scans, and duplicate selection keeps at least one copy.
- A treemap or sunburst chart shows where space went, and two scans can be compared to see what grew.
- It also uninstalls apps with their leftovers, manages startup items, clears browsing traces and shows system figures in the menu bar.

DaisyDisk concentrates on mapping disk usage and removing what you find there. MangoDisk puts the cleanup rules, uninstaller and monitor in the same window.

Scanning and cleanup happen on the Mac. The privacy policy says file names and results are not uploaded by default, although update checks send a random installation ID, version and language details. AI explanations are optional. MangoDisk's cloud service is a supporter benefit, bought with a one-time payment, and receives each item's name and full path. You can instead connect your own provider or a local model.

It needs macOS 12.5 or later and comes as a universal disk image. There is also a separate command-line version, which only scans until you tell it to apply.

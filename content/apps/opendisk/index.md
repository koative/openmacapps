---
name: "OpenDisk"
summary: "Scans drives to locate large files, rescans only changed folders, and deletes selected items in one step."
category: "Utilities"
tags:
  - disk-usage
  - storage
  - cleanup
  - visualization
alternativeTo:
  - daisydisk
repository: https://github.com/137137137/OpenDisk
website: https://opendisk.app
license: "MIT"
licenseUrl: https://github.com/137137137/OpenDisk/blob/main/LICENSE
download: https://opendisk.app
macos: "14"
arch: both
freeDownload: true
homebrew: "opendisk"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/137137137/OpenDisk
  - https://github.com/137137137/OpenDisk/blob/main/LICENSE
  - https://opendisk.app
  - https://github.com/137137137/OpenDisk/releases
  - https://formulae.brew.sh/cask/opendisk
  - https://apps.apple.com/app/opendisk/id6793260558
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/137137137/OpenDisk/main/OpenDisk/Resources/Assets.xcassets/AppIcon.appiconset/icon_256.png
    credit: "OpenDisk contributors"
    license: "MIT; upstream project asset, trademarks retained"
---

Run a scan on a crowded Mac drive to see which folders take up the most space, with results appearing before the pass finishes. OpenDisk is an MIT-licensed alternative to DaisyDisk, scanning a 1 TB drive on an Apple silicon Mac with a cold cache in 17 seconds versus 37 seconds for DaisyDisk.

Later rescans replay filesystem events and revisit only folders that changed. External drives show up as soon as you plug them in. Purgeable space and caches appear so totals line up with macOS.

- Click into folders to inspect contents and hover over items to view exact sizes.
- Search every file on the drive by name, with matches updating as you type.
- Drag items into the Collector to total recoverable space, then delete permanently or move them to the Trash.
- Check for duplicates, skipping files in photo libraries, apps, the Trash, hidden folders, or system folders when started there.

OpenDisk requires macOS 14 or later on Apple silicon or Intel Macs. It blocks deleting system folders, your home folder, or your Library. The direct download and Homebrew cask need Full Disk Access to scan the whole drive. The Mac App Store build is sandboxed and only scans locations you pick. There are no accounts or analytics; the direct download only contacts opendisk.app for updates via Sparkle.

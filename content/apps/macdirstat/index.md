---
name: "MacDirStat"
summary: "A WinDirStat-inspired disk space analyzer that draws every file on a drive as a color-coded treemap."
category: "Utilities"
tags:
  - disk-usage
  - storage
  - visualization
alternativeTo:
  - daisydisk
  - windirstat
repository: https://github.com/phalladar/MacDirStat
website: https://github.com/phalladar/MacDirStat
license: "MIT"
licenseUrl: https://github.com/phalladar/MacDirStat/blob/main/LICENSE
download: https://github.com/phalladar/MacDirStat/releases
arch: both
macos: "15"
homebrew: "macdirstat"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/phalladar/MacDirStat
  - https://github.com/phalladar/MacDirStat/blob/main/LICENSE
  - https://github.com/phalladar/MacDirStat/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/phalladar/MacDirStat/main/Sources/MacDirStat/AppIcon.icns
    credit: "Josh Auriemma (phalladar)"
    license: "MIT repository asset; trademarks retained"
---

Click a drive or pick a folder to map every file as a rectangle sized by disk usage and colored by type, nested inside folder frames. Unlike Windows-only WinDirStat, MacDirStat runs natively on macOS and installs directly or via Homebrew (`brew install --cask macdirstat`).

- Treemap navigation: open folders in place, switch between type and folder colors, zoom with a pinch, or double-click to drill down.
- Sidebar and inspector: browse folders ranked largest first, view a file-type breakdown chart, and toggle between Allocated Size and File Size.
- Trash and Finder actions: reveal items in Finder, copy paths, or move files and folders to the Trash after confirmation without permanent deletion.
- Cloud-aware scanning: measure OneDrive, SharePoint, and iCloud Drive placeholders without downloading them, while skipping cloud-only folders.
- Accessibility and shortcuts: navigate treemap blocks with VoiceOver and use ⌘+, ⌘−, or ⌘R to adjust depth or rescan.

MacDirStat is signed with an Apple Developer ID, notarized by Apple, and runs on Apple silicon and Intel Macs with macOS 15 or later. Optional Full Disk Access lets scans read protected folders such as Mail and Messages.

The app contains no networking code, analytics, crash reporting, or automatic update checks. Your file list never leaves your Mac, so update via Homebrew or by downloading a new release.

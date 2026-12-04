---
name: "TabTool"
summary: "Opens CSV and TSV files as an editable table, detecting encoding and delimiter, and handles multi-gigabyte files."
category: "Productivity"
tags:
  - spreadsheets
  - data-analysis
  - cross-platform
  - ios
  - plain-text
repository: "https://github.com/shurco/tabtool"
website: "https://tabtool.shurco.app"
license: "MIT"
licenseUrl: "https://github.com/shurco/tabtool/blob/main/LICENSE"
download: "https://github.com/shurco/tabtool/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "shurco/tap/tabtool"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/shurco/tabtool"
  - "https://github.com/shurco/tabtool/blob/main/LICENSE"
  - "https://github.com/shurco/tabtool/releases/tag/v1.0.2"
  - "https://tabtool.shurco.app"
  - "https://github.com/shurco/homebrew-tap/blob/main/Casks/tabtool.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/shurco/tabtool/blob/main/app/apple/Shared/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: Dmitry Shurco
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

TabTool opens a CSV, TSV or text file and shows it as a grid you can edit. It works out the encoding, delimiter, quote and escape characters, decimal mark and whether the first row is a header, and you can correct any of them from a format bar. Cells, rows and columns can be added, deleted, dragged into a new order and sorted.

Find searches every cell, Go to Row jumps to a line number, and filters hide rows that do not match. Undo and redo cover cell edits, structure changes and pastes. Rows and columns copy and paste as TSV, so they move cleanly into other apps.

Files of 100 MB or more open in a large-file mode. The file is memory-mapped and indexed in the background, so rows appear at once even for a 5 GB file. Saving keeps the original encoding, delimiter, byte-order mark and line endings unless you change them, and you can export to JSON or XML. There are no formulas, styles or charts.

The interface comes in 11 languages. The Mac app is written in Swift and is also free on the Mac App Store, in one listing with the iPhone version. The GitHub build needs macOS 14 or later, runs on Apple silicon and Intel, and is notarized, with no network access.

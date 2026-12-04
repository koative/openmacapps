---
name: "neatly"
summary: "Renames downloads, screenshots and photos that carry meaningless names, using Apple Intelligence on the Mac."
category: "Productivity"
tags:
  - files
  - organization
  - local-ai
  - menu-bar
  - screenshots
repository: "https://github.com/alpozaydin/neatly"
website: "https://alpozaydin.github.io/neatly/"
license: "MIT"
licenseUrl: "https://github.com/alpozaydin/neatly/blob/main/LICENSE"
download: "https://github.com/alpozaydin/neatly/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/alpozaydin/neatly"
  - "https://github.com/alpozaydin/neatly/blob/main/LICENSE"
  - "https://github.com/alpozaydin/neatly/releases/tag/v0.7.0"
  - "https://alpozaydin.github.io/neatly/"
  - "https://github.com/alpozaydin/neatly/blob/main/docs/GUIDE.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/alpozaydin/neatly/releases/download/v0.7.0/neatly.dmg
    credit: neatly contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

neatly gives files with throwaway names a name that says what they are. A screenshot is renamed the moment you take it, after what is on screen. A new download gets a suggested name and folder in a small popup, and keeps the new name if you are away. Photos are named after what they show and where they were taken.

Only names such as `IMG_4821`, `Screenshot 2026-…` or `document (3)` are touched; names you chose are left alone. For each file neatly reads as little as it needs, such as the source, the title, the first page of a PDF or the text on a screenshot. Simple rules handle invoices, receipts and tickets first. Apple's on-device model names the rest, and answers that do not match the file's own text are dropped.

- Whole folders such as the Desktop or Downloads can be renamed at once, with every name shown for review first.
- Right-click files in Finder and choose Rename with neatly.
- A history lists every change with a Revert button, and "Always do this" turns a choice into a rule.
- Name style is adjustable: natural words or hyphens, short or long, with or without dates.

Three lookups go online and can be switched off: the update check, arXiv paper titles and place names for photo coordinates through Apple Maps.

The app lives in the menu bar and needs macOS 26 with Apple Intelligence, on an Apple silicon Mac. Version 0.7.0 is signed and notarized.

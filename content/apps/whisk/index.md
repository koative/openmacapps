---
name: "Whisk"
summary: "Open-source clipboard manager with a bottom panel that keeps text, links, images and files, with pins and search."
category: "Productivity"
tags:
  - clipboard-manager
  - paste
  - search
  - menu-bar
alternativeTo:
  - paste
repository: "https://github.com/nathan-poncet/whisk"
website: "https://nathan-poncet.github.io/whisk/"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/nathan-poncet/whisk/blob/main/LICENSE"
download: "https://github.com/nathan-poncet/whisk/releases"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/nathan-poncet/whisk"
  - "https://github.com/nathan-poncet/whisk/blob/main/LICENSE"
  - "https://github.com/nathan-poncet/whisk/releases"
  - "https://nathan-poncet.github.io/whisk/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/nathan-poncet/whisk/releases/download/v1.0.3/Whisk.dmg"
    credit: "Nathan Poncet"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
---

Press Shift-Command-V to open a bottom panel holding text, links, images, files, and colors you copied earlier. Click a card to copy it back, and it pastes directly when Accessibility access is granted. Press Option-Return to paste as plain text. The panel follows the style of Paste, while keeping the source code open under GPL-3.0.

- Search filters by content or source app, combining operators like `app:safari`, `type:link`, and `pinned` with app and category chips.
- Pins (`Command-P`) survive clearing and expiration, and `Command-Z` undoes up to twenty edits, deletions, or clears.
- A paste stack queues cards with Shift-Return and pops them in order anywhere with Option-Command-V.
- Cards support previews (`Command-Y`), inline edits (`Command-E`), drag and drop, and right-click text rewrites such as case changes or formatted JSON.
- Retention expires history after 24 hours, 7 days, 30 days, or never, alongside pause controls and per-app exclusions.

Whisk runs on macOS 14 or later as a universal build for Apple silicon and Intel Macs. The Liquid Glass panel requires macOS 26, with translucent materials on older systems. Direct pasting needs Accessibility permission; without it, selecting a card still copies it to the clipboard. Where macOS asks before apps read the clipboard, Whisk opens a Clipboard Access window at every launch until you allow it, and records nothing until then. Releases are signed with a Developer ID and notarized.

History stays locally in a SQLite file under Application Support, and concealed password-manager entries are never recorded. Two optional features use the network, each with a Settings switch: link previews fetch URL metadata once, and update checks query GitHub releases.

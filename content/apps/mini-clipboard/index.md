---
name: "Mini Clipboard"
summary: "Clipboard manager that keeps copied text, links, images, files and colours in a searchable panel with pinboards."
category: "Productivity"
tags:
  - clipboard
  - clipboard-manager
  - pinboards
  - keyboard-shortcuts
alternativeTo: ["paste"]
repository: "https://github.com/PGshen/mini-clipboard"
website: "https://mini-clipboard.zero-zero.cc"
license: "Apache-2.0"
licenseUrl: "https://github.com/PGshen/mini-clipboard/blob/main/LICENSE"
download: "https://github.com/PGshen/mini-clipboard/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/PGshen/mini-clipboard"
  - "https://github.com/PGshen/mini-clipboard/blob/main/LICENSE"
  - "https://github.com/PGshen/mini-clipboard/blob/main/README.en.md"
  - "https://github.com/PGshen/mini-clipboard/releases/tag/v1.0.3"
  - "https://mini-clipboard.zero-zero.cc"
assets:
  - path: ./assets/icon.png
    source: https://github.com/PGshen/mini-clipboard/releases/download/v1.0.3/Mini-Clipboard.dmg
    credit: Mini Clipboard contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Mini Clipboard records what you copy and keeps it in a panel that slides up when you press ⇧⌘P. Text, links, images, files and colours all land in the history. You find an item by typing, which searches as you go, and double-click it or press Return to paste it into the app you were using.

- The history shows as a horizontal strip, a vertical list or a grid, and Space opens a quick preview of the selected item.
- Pinboards keep items you reuse apart from the running history, each with its own name and colour.
- Filters narrow the list by type or by the app the item was copied from.
- Paste as plain text strips the formatting from a copied item.
- Shift or Command clicks select several items at once.

Unpinned history is cleared after 30 days by default, and you can change that period in settings, along with the shortcut, the layout and where the panel sits. Pasting straight into another app needs the Accessibility permission, which the app asks for on first run. Data stays in a folder under Application Support on the Mac.

Paste covers the same ground with a history strip and pinboards. Mini Clipboard has no iCloud sync between devices, and its code is open under Apache-2.0.

Version 1.0.3, released in December 2025, is a Universal build for Apple silicon and Intel that needs macOS 12 or later. It is ad-hoc signed and not notarized, so macOS asks you to allow it in Privacy & Security the first time. The interface is in Chinese and English.

---
name: "ClipHat"
summary: "Keeps copied text, links, images and documents in a searchable panel docked to a screen edge, with pins and filters by type."
category: "Productivity"
tags:
  - clipboard-manager
  - clipboard
  - menu-bar
  - drag-and-drop
repository: "https://github.com/getguruhat/cliphat-macos"
website: "https://guruhat.com/apps/cliphat/"
license: "MIT"
licenseUrl: "https://github.com/getguruhat/cliphat-macos/blob/main/LICENSE"
download: "https://github.com/getguruhat/cliphat-macos/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/getguruhat/cliphat-macos"
  - "https://github.com/getguruhat/cliphat-macos/blob/main/LICENSE"
  - "https://github.com/getguruhat/cliphat-macos/releases/tag/v1.0.3"
  - "https://guruhat.com/apps/cliphat/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/getguruhat/cliphat-macos/blob/main/ClipHatIcon.png
    credit: GuruHat contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

ClipHat stores what you copy and opens it with Command-Shift-V in a panel attached to the left, right, top or bottom edge of the screen. Select an entry and press Return, or click it, to put it back on the clipboard, then paste with Command-V in the app you came from.

It keeps text, web links, images and regular files such as PDFs, Word documents and spreadsheets. Filter icons narrow the list to one kind, and a search field finds the rest. Images get thumbnails and documents get Quick Look previews. Pinned entries stay at the top.

Copied files are saved as copies, so they still work after the original moves or is deleted. Images up to 10 MB and other files up to 20 MB are kept, and folders are skipped. You can drag any entry out of the panel as a real file, for example into Finder or a chat with an AI agent. Settings set the history length from 10 to 5,000 items, choose which kinds to store and list apps to ignore. Capture can be paused at any time.

The app is written in Swift with SQLite, and history stays on the Mac without an account or analytics. ClipHat needs macOS 13 or later. Version 1.0.3 is built for Apple silicon and is ad-hoc signed, so macOS asks you to confirm the first launch.

---
name: "Notes Backdrop"
summary: "Draws your notes and the links between them as a wallpaper that changes while you write."
category: "Utilities"
tags:
  - wallpaper
  - notes
  - visualization
  - markdown
  - menu-bar
repository: "https://github.com/william-ricchiuti/notes-backdrop"
website: "https://github.com/william-ricchiuti/notes-backdrop"
license: "MIT"
licenseUrl: "https://github.com/william-ricchiuti/notes-backdrop/blob/main/LICENSE"
download: "https://github.com/william-ricchiuti/notes-backdrop/releases"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "william-ricchiuti/tap/notes-backdrop"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/william-ricchiuti/notes-backdrop"
  - "https://github.com/william-ricchiuti/notes-backdrop/blob/main/LICENSE"
  - "https://github.com/william-ricchiuti/notes-backdrop/releases/tag/v1.0.0-beta.2"
assets:
  - path: ./assets/icon.png
    source: https://github.com/william-ricchiuti/notes-backdrop/blob/main/packaging/icon/icon-1024.png
    credit: Notes Backdrop contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Choose your notes folder and Notes Backdrop turns it into a picture behind your desktop icons: each note is a point, each link a line. Save a note, and the graph updates.

It recognizes Obsidian vaults, Logseq, Dendron, Foam, Zettlr and org-roam folders, and plain Markdown files that link to each other. Any other folder works as well. In that case every file becomes a dot attached to its folder, colored by type, and the app looks only at names, sizes and dates.

You can change how it looks in several ways:

- Five themes range from a glowing graph to stars, aurora curtains and ink on paper.
- Presets set colors, glow and labels, and you can save your own.
- Layouts include force, rings, a timeline and a galaxy.
- Motion is off at first and can be turned on.

The picture appears on every Space and display. The current view can be exported as a PNG. A menu bar icon pauses the wallpaper, and the settings are also stored in a text file you can edit.

Large folders are cut off at 35,000 files outside Obsidian vaults, and folders such as `node_modules` are skipped. Notes that iCloud has moved off your Mac do not show until they are downloaded again.

Your notes are read and never changed. The only network request is a daily update check on GitHub.

Notes Backdrop was called Constellate before, and it copies the old settings over. This is a beta, 1.0.0-beta.2, marked as a pre-release. It is a universal app for Apple silicon and Intel, needs macOS 13 or later and is notarized by Apple.

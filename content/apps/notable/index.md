---
name: "Notable"
summary: "Small note app with search as you type, local storage and optional encryption for each note."
category: "Productivity"
tags:
  - notes
  - local-first
  - encryption
repository: "https://github.com/jmcfarlane/notable"
website: "https://github.com/jmcfarlane/notable"
license: "MIT"
licenseUrl: "https://github.com/jmcfarlane/notable/blob/main/LICENSE"
download: "https://github.com/jmcfarlane/notable/releases"
arch: intel
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "No release since April 2023; later commits are mostly dependency updates (checked 2026-11-06)."
sources:
  - "https://github.com/jmcfarlane/notable"
  - "https://github.com/jmcfarlane/notable/blob/main/LICENSE"
  - "https://github.com/jmcfarlane/notable/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jmcfarlane/notable/releases/download/v0.4.0/notable-v0.4.0.darwin-amd64.zip
    credit: Notable contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Type a tag, prefix, or word to filter your notes in real time without leaving the keyboard. Notable keeps all your notes on your Mac in a local datastore, works completely offline, and shows a shortcut sheet via `?` when the note body is not focused.

The macOS release zip includes both a standalone binary and a Mac app bundle with no external runtime dependencies. You can also install it from source with Go or run it inside a Docker container on port 8080.

- Encrypts individual notes separately when you want extra protection on disk.
- Opens several notes at once in tabs, with autosave and visual marks for unsaved edits.
- Re-indexes notes on demand through the API or a button inside the `?` modal, useful after backups or restores.
- Supports experimental syncing through Keybase and Syncthing.

Everything stays local to your computer unless you opt into experimental Keybase or Syncthing syncing. Note that the Mac download is an Intel (`darwin-amd64`) build from April 2023, and the project does not list a minimum macOS version. The repository received its last push in December 2025 and uses the MIT license. Apple silicon Macs run this Intel app through Rosetta 2.

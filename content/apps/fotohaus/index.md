---
name: "Fotohaus"
summary: "Private photo organizer for Apple silicon Macs with face and text search and non-destructive editing, all on-device."
category: "Productivity"
tags:
  - photography
  - privacy
  - native
  - search
alternativeTo:
  - google-photos
repository: "https://github.com/aelnagish/Fotohaus"
website: "https://aelnagish.github.io/Fotohaus/"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/aelnagish/Fotohaus/blob/main/LICENSE"
download: "https://github.com/aelnagish/Fotohaus/releases/latest"
arch: apple-silicon
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/aelnagish/Fotohaus"
  - "https://github.com/aelnagish/Fotohaus/blob/main/LICENSE"
  - "https://github.com/aelnagish/Fotohaus/releases"
  - "https://aelnagish.github.io/Fotohaus/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/aelnagish/Fotohaus/main/packaging/Fotohaus.icns"
    credit: "Abdullah Yusuf"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
---

Point Fotohaus at the photo folders already on your Mac and flip through shots with the arrow keys, with no import into a hidden library. On double-click, a picture opens over your desktop so you can zoom, star, or rotate it and press Esc to go back.

All face recognition, editing, and search stay on your computer. The developer says no pixels are uploaded, with no account, cloud, or tracking. Unlike Google Photos, Fotohaus keeps your originals in their existing folders and runs without a cloud account.

- Search by person, place, tag, or date, and use Apple's on-device Vision on Mac to find objects, scenes, and text inside images.
- Edit non-destructively with crop, straighten, light, shadows, highlights, color temperature, retouch, and denoise, then copy a look or batch edit other photos.
- Group bursts, RAW+JPEG pairs, and Live Photos into stacks, read and write `.picasa.ini` metadata, and lock sensitive items behind Touch ID in Private.
- Export collages, slideshows, movies with music, PDFs, or web galleries, or query your library from Terminal with `fotohaus-cli` and MCP.

Fotohaus requires an Apple Silicon Mac (M1 or newer) on macOS 14 or later, with no Intel release. The app is not notarized, so macOS blocks the first launch unless you click Open Anyway in Privacy and Security or clear quarantine with `xattr -cr`. The Homebrew cask skips that warning and adds `fotohaus-cli`.

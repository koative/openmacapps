---
name: "Convertino"
summary: "Radial file converter: drag a file, tap Shift and pick a conversion from the petal menu."
category: "Productivity"
tags:
  - files
  - images
  - keyboard-shortcuts
  - cross-platform
alternativeTo:
  - permute
repository: "https://github.com/hasanzadee/convertino"
website: "https://github.com/hasanzadee/convertino"
license: "MIT"
licenseUrl: "https://github.com/hasanzadee/convertino/blob/main/LICENSE"
download: "https://github.com/hasanzadee/convertino/releases/latest"
macos: "13"
arch: both
notarized: false
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/hasanzadee/convertino"
  - "https://github.com/hasanzadee/convertino/blob/main/LICENSE"
  - "https://github.com/hasanzadee/convertino/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hasanzadee/convertino/releases/download/v1.4.2/convertino-macos-arm64.zip
    credit: Convertino contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Start dragging a file and tap Shift to open a radial menu of conversions under your cursor. Drop it on a petal. The output lands beside the original without overwriting it. Convertino is an MIT-licensed alternative to Permute that keeps you out of separate app windows.

Press the trigger key again, Tab, or the scroll wheel to switch between Convert, Tools, and extra rings. You can also run it on clipboard items or a screen capture, chain actions into recipes, or call the `convertino` CLI.

- Convert images, PDFs, documents, e-books, web pages, mail, CAD, 3D models, fonts, data, video, audio, subtitles, and archives.
- Edit files with crop, annotate, redact, OCR, compression, PDF tools, and optional offline photo AI such as Cut out.
- Translate documents, PDFs, and subtitles while keeping layout, using offline Firefox models or your own cloud or local API.
- Automate tasks with watch folders, batch rename, checksum verification, duplicate reports, and custom commands.

Convertino requires macOS 13 or later on Apple silicon or Intel. Intel Macs lack the Cut out petal. Builds are not notarized, so use the install script to clear quarantine, and add ffmpeg, Ghostscript, or LibreOffice for optional helpers. Conversions stay offline unless you pick online translation, which asks before sending text the first time and keeps keys in macOS Keychain.

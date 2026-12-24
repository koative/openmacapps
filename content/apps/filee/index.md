---
name: "Filee"
summary: "Converts files you drag onto a ring of formats that opens at the cursor, without uploading them."
category: "Utilities"
tags:
  - conversion
  - files
  - images
  - video
  - pdf
  - drag-and-drop
  - cross-platform
alternativeTo:
  - permute
repository: "https://github.com/KnifeLemon/Filee"
website: "https://filee.sh"
license: "MIT"
licenseUrl: "https://github.com/KnifeLemon/Filee/blob/main/LICENSE"
download: "https://github.com/KnifeLemon/Filee/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/KnifeLemon/Filee"
  - "https://github.com/KnifeLemon/Filee/blob/main/LICENSE"
  - "https://github.com/KnifeLemon/Filee/releases/tag/v2.7.0"
  - "https://github.com/KnifeLemon/Filee/blob/main/docs/ENGINES.md"
  - "https://filee.sh"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Filee on the Donut toolbar page, with file type profiles, a radial menu of formats and a list of presets."
    source: "https://github.com/KnifeLemon/Filee/blob/3c34ab3f62a3829e83de70b9a45ee6e860740341/docs/media/page-toolbar-en.png"
    credit: "Filee contributors"
assets:
  - path: ./assets/icon.png
    source: "https://github.com/KnifeLemon/Filee/blob/main/src/Filee.App/Assets/Icons/filee.png"
    credit: "KnifeLemon"
    license: "MIT; upstream app icon, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/KnifeLemon/Filee/blob/3c34ab3f62a3829e83de70b9a45ee6e860740341/docs/media/page-toolbar-en.png"
    credit: "Filee contributors"
    license: "MIT (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

Hold Option while you drag a file and a ring of formats opens around the cursor. Drop the file on one and Filee saves the converted copy next to the original. The ring shows only formats that fit what you are dragging, and pressing Tab flips it to a second side with less common ones.

It handles far more than media:

- images, including camera RAW, HEIC and PSD
- PDF, Word, Excel, PowerPoint and the Korean HWP formats
- video, audio and subtitles
- e-books, archives, fonts, CAD drawings, 3D models and map data

Presets set quality, size, page ranges, the output folder and file names. There is also a crop step for pictures, a RAW developing window, a tool that covers e-mail addresses and card numbers in screenshots, and watch folders that convert whatever lands in them. Permute works from a window and a queue for media files, while Filee starts from the drag itself and also covers documents.

Some formats need an extra engine that Filee downloads when you ask for it: FFmpeg for video and audio, LibreOffice for older office files, Ghostscript, Pandoc or calibre for others. Conversion happens on your Mac. The app goes online to look for updates, to fetch engines, for the shared preset gallery and for links you drag in from a browser.

The Mac version is labeled a preview. It needs macOS 13 or later, comes as separate Apple silicon and Intel disk images, and is ad-hoc signed without notarization, so the first launch has to be allowed in Privacy & Security. The drag gesture needs the Accessibility permission.

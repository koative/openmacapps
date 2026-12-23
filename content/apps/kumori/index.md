---
name: "Kumori"
summary: "Opens a ring of actions beside the pointer while you drag a file, to convert, zip, read or AirDrop it."
category: "Utilities"
tags:
  - conversion
  - image-converter
  - drag-and-drop
  - finder
  - menu-bar
  - ocr
  - pdf
repository: https://github.com/lius24/kumori
website: https://github.com/lius24/kumori
license: "MIT"
licenseUrl: https://github.com/lius24/kumori/blob/main/LICENSE
download: https://github.com/lius24/kumori/releases/latest
macos: "15"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/lius24/kumori
  - https://github.com/lius24/kumori/blob/main/LICENSE
  - https://github.com/lius24/kumori/releases/tag/v0.1.1
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/lius24/kumori/releases/download/v0.1.1/Kumori-0.1.1.dmg
    credit: Kumori contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Kumori adds quick actions to an ordinary drag. Start dragging a file in Finder, tap Shift once, and a ring of bubbles appears next to the pointer. Let go toward one of them and the job is done.

- Images convert between JPG, PNG, HEIC and WebP, or become a PDF.
- Word and RTF documents become PDFs.
- Several files dropped on PDF open a window where you reorder, rotate and remove pages first.
- Copy Text reads English and Chinese text from images and PDFs.
- Other bubbles copy the path, make a ZIP, open AirDrop or move the file to the Trash.

Results are saved next to the original under a new name, and nothing is overwritten. Pictures dragged out of Safari or Chrome work too, as does the thumbnail macOS shows after a screenshot. Those results go to Downloads.

Video and audio files are not converted. WebP output needs a small extra tool from Homebrew, and its bubble stays hidden without it. Word documents keep their layout best when Microsoft Word is installed; otherwise macOS does the conversion and a notification warns you.

Everything runs on the Mac without a connection, and no special permissions are needed. You can hide the bubbles you do not use from the menu bar icon.

Version 0.1.1 is a universal build for macOS 15 or later, but the developer has not tried it on Intel. It is self-signed and not notarized, so macOS blocks the first launch until you allow it.

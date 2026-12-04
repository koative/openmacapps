---
name: "Pinstill"
summary: "Captures a screen region, marks it up in place, and pins the result as a floating window or a row of reference images."
category: "Utilities"
tags:
  - screenshot-tool
  - screenshots
  - annotation
  - ocr
  - menu-bar
alternativeTo:
  - cleanshot
  - snipaste
repository: "https://github.com/echoVic/Pinstill"
website: "https://pinstill.echovic.com"
license: "MIT"
licenseUrl: "https://github.com/echoVic/Pinstill/blob/main/LICENSE"
download: "https://github.com/echoVic/Pinstill/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/echoVic/Pinstill"
  - "https://github.com/echoVic/Pinstill/blob/main/README.en.md"
  - "https://github.com/echoVic/Pinstill/blob/main/LICENSE"
  - "https://github.com/echoVic/Pinstill/releases/tag/v0.4.2"
  - "https://pinstill.echovic.com"
  - "https://cleanshot.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/echoVic/Pinstill/blob/main/resources/icon.png
    credit: Pinstill contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Pinstill takes a screenshot when you press Command-Shift-1 and drag a region or click a highlighted window. The markup toolbar opens on the selection itself, so you annotate in place and then copy, save or pin the result. Selections can span displays.

The desktop freezes while you select. A pixel loupe, a colour picker that copies HEX values, and a measuring tool help with design work.

- Markup covers rectangles, arrows, text, mosaic, highlights and tiled watermarks, with undo and a 40-colour palette.
- Pins are floating windows that stay on top and can be faded, rotated or made click-through. A Pin Manager groups them, and up to 60 come back at launch.
- A "clothesline" hangs several captures in a row just below the menu bar, as references beside your work.
- Scrolling capture, text extraction with on-device OCR, and QR code scanning through macOS Vision are built in.

Translation and model-based OCR are optional and use a model service you configure.

CleanShot X covers the same capture, markup and pinning, plus screen recording and cloud sharing. Pinstill has no recording or cloud upload, and adds the clothesline for keeping references in view.

The menus and windows are in Simplified Chinese, while the README and website also come in English. The notarized Universal disk image needs macOS 13 or later and the Screen Recording permission.

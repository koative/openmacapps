---
name: "Sitch"
summary: "Captures part of the screen and marks it up with arrows, shapes, text and redaction, without any network calls."
category: "Utilities"
tags:
  - screenshots
  - annotation
  - privacy
  - images
repository: "https://github.com/phalladar/Sitch"
website: "https://phalladar.github.io/Sitch/"
license: "MIT"
licenseUrl: "https://github.com/phalladar/Sitch/blob/main/LICENSE"
download: "https://github.com/phalladar/Sitch/releases"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/phalladar/Sitch"
  - "https://github.com/phalladar/Sitch/blob/main/LICENSE"
  - "https://github.com/phalladar/Sitch/releases"
  - "https://phalladar.github.io/Sitch/"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Sitch annotating a captured dashboard with an arrow, a box, a highlight and blurred values."
    source: "https://github.com/phalladar/Sitch/blob/f61ead656bd4a44dc1473ade82dc5f886b76c84c/docs/assets/editor-mac.png"
    credit: "Sitch contributors"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/phalladar/Sitch/main/mac/Resources/AppIcon.icns"
    credit: "Josh Auriemma"
    license: "MIT; upstream app icon, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/phalladar/Sitch/blob/f61ead656bd4a44dc1473ade82dc5f886b76c84c/docs/assets/editor-mac.png"
    credit: "Sitch contributors"
    license: "MIT (repository license); upstream README screenshot, trademarks retained"
---

Press ⌘⌥4 in Sitch, drag over part of the screen, and the capture opens in an editor where you can point at things, label them and hide what should stay private. A click captures a single window instead, and every capture is copied to the clipboard straight away. The hotkeys can be changed in Settings.

The editor's tools cover the usual bug report or how-to:

- Arrows in tapered, filled, open, concave and double-headed styles.
- Text, rectangles, ellipses, lines, a freehand pen and a highlighter.
- Numbered step markers, stamps, emoji stickers and image overlays.
- A spotlight that dims everything around one area, plus a non-destructive crop.
- Pixelate, blur, solid block or stripes for redaction.

Marks stay editable until you export to PNG, JPEG, PDF or TIFF, or drag the image into another app. Redactions are flattened into the exported file. For real secrets the project advises solid block or stripes, because blur and pixelation can sometimes be partly reversed. Region captures stay on the display where the drag began, and HDR screens are captured in SDR.

The universal Mac build needs macOS 15 or later, is signed and notarized, and asks for Screen Recording permission. A Windows version ships too. The developer says Sitch makes no network connections and needs no account.

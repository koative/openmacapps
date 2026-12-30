---
name: "OCR"
summary: "Copies the text in any part of the screen after a shortcut and one drag, tables and code layout included."
category: "Utilities"
tags:
  - "ocr"
  - "text-recognition"
  - "screen-capture"
  - "keyboard-shortcuts"
  - "qr-code"
repository: "https://github.com/geragarazagh/ocr"
website: "https://geragaraza.com/apps/ocr/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/ocr/blob/main/LICENSE"
download: "https://github.com/geragarazagh/ocr/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/ocr"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/ocr"
  - "https://github.com/geragarazagh/ocr/releases/tag/v0.9"
  - "https://geragaraza.com/apps/ocr/"
  - "https://github.com/geragarazagh/ocr/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/ocr/blob/main/skills/ocr/SKILL.md"
  - "https://github.com/geragarazagh/ocr/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/ocr/blob/main/docs/icon.png", "credit": "OCR contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Press the shortcut, drag over a part of the screen, and the text inside lands on the clipboard. OCR reads whatever is visible: a paused video, a scanned PDF, an error message that cannot be selected.

What you paste keeps its shape. Lines of a wrapped paragraph are joined into one, while code and terminal output keep their indentation and columns. On macOS 26 and later a table is copied by its cells, separated by tabs, so it drops into a spreadsheet.

Recognition uses Apple's Vision framework on the Mac itself. The languages are therefore the ones your macOS version supports, and a newer system reads more of them. One line is read in one language, with a second pass for foreign words inside it.

- When the area holds no text, a QR code or barcode in it is read instead.
- `ocr-cli` reads image files from Terminal with the same rules.
- The app has one small window for the shortcut and Open at Login, and nothing in the Dock or menu bar.

There is no history and no translation. The shortcut starts as Option-Command-6 and can be changed.

OCR asks for the Screen Recording permission. Version 0.9 needs an Apple silicon Mac with macOS 13 or later, and the build is signed and notarized.

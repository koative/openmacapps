---
name: "PdfCraft"
summary: "Reads, searches, reorders, combines, splits and password-protects PDF files, with comments, form filling and OCR."
category: "Productivity"
tags:
  - pdf
  - pdf-tools
  - annotation
  - forms
  - ocr
  - documents
alternativeTo:
  - adobe-acrobat
  - pdf-xchange-editor
repository: "https://github.com/storytold/pdfcraft"
website: "https://getartcraft.com/apps/pdfcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/pdfcraft/blob/main/LICENSE-APACHE"
download: "https://github.com/storytold/pdfcraft/releases/latest"
macos: "11"
arch: both
notarized: true
homebrew: "pdfcraft"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/pdfcraft"
  - "https://github.com/storytold/pdfcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/pdfcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/pdfcraft/blob/main/ROADMAP.md"
  - "https://github.com/storytold/pdfcraft/releases/tag/v0.23.2"
  - "https://getartcraft.com/apps/pdfcraft"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "PDFCraft viewing a showcase PDF, with the tools list on the left and review comments on the right."
    source: "https://github.com/storytold/pdfcraft/blob/f38a5d82557b94dabdfa3ad7aad930fffa246597/docs/images/pdfcraft-viewer.png"
    credit: "PdfCraft contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/pdfcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.pdfcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/storytold/pdfcraft/blob/f38a5d82557b94dabdfa3ad7aad930fffa246597/docs/images/pdfcraft-viewer.png"
    credit: "PdfCraft contributors"
    license: "MIT OR Apache-2.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

PdfCraft opens PDF files for reading, searching and rearranging, then saves your changes back into the same file. Matches appear as you type in the search field. Selected text copies out in reading order, even from columns, right-to-left scripts or vertical Japanese.

The Organize pages view lays the whole document out as thumbnails for page work, and other commands cover the rest:

- rotate, delete or move pages, and insert blank pages or pages from another PDF
- combine several files into one, each with its own bookmark
- extract chosen pages, or split a document every few pages, with links, form fields and attachments still working
- fill in forms, add threaded comments and redact text
- open files encrypted with anything from 40-bit RC4 to AES-256, and add passwords of your own

Saves append to the file instead of rewriting it, so the original bytes stay intact. Undo keeps working after a save. Recognize text turns a scan into searchable text and shows a review screen that colours each word by the engine's confidence. Recognition is reliable for Latin script only.

PdfCraft is an early alpha. Editing text that is already on the page is unreliable, and that is the main thing Adobe Acrobat and PDF-XChange Editor still do better. Office documents cannot be turned into PDFs yet either. Because it is a clean-room rewrite from the published PDF standard, it reads any standard PDF without Adobe software, and it needs no account. Documents stay on the Mac, and there is no telemetry. It does check online for a newer release at launch, which Preferences can switch off.

The Mac download is a universal disk image for Apple silicon and Intel, signed and notarized, for macOS 11 or later. Inside the app sits `pdfcraft-cli`, which scripts the same operations and can run as an MCP server for AI agents if you add it to an agent's settings.

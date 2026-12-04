---
name: "DartPDF"
summary: "Edits PDFs on the Mac: annotates, fills forms, signs, redacts, runs OCR and compares files, with nothing uploaded."
category: "Productivity"
tags: ["pdf", "pdf-tools", "annotation", "ocr", "cross-platform"]
alternativeTo: ["adobe-acrobat"]
repository: "https://github.com/ben-milanko/dart-pdf"
website: "https://dart-pdf.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/ben-milanko/dart-pdf/blob/main/LICENSE"
download: "https://github.com/ben-milanko/dart-pdf/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ben-milanko/dart-pdf"
  - "https://github.com/ben-milanko/dart-pdf/blob/main/LICENSE"
  - "https://github.com/ben-milanko/dart-pdf/releases/tag/app-v16.1.1"
  - "https://dart-pdf.com"
  - "https://www.adobe.com/acrobat.html"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ben-milanko/dart-pdf/blob/main/app/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_1024.png
    credit: DartPDF contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DartPDF opens a PDF and lets you mark it up, fill it in and sign it on your own Mac. Highlight and comment on text, fill an existing form or type onto a flat one, draw a signature or add a certificate-backed digital signature, then save. Files are not uploaded anywhere, and no account is needed.

The editing goes further than annotation:

- Redaction blanks out passages before you share a copy.
- OCR makes scanned pages searchable and selectable.
- Text in the PDF can be edited in place, and pages can be reordered and stamped.
- Two PDFs can be compared to show what changed.

Edits are saved as incremental updates, so existing digital signatures in a document stay valid. Annotations can be filtered by type and author.

Everything sits on the project's own PDF engine, written entirely in Dart without PDFium. The same repository publishes that engine as a Flutter SDK for other developers, and the app is built from it for Mac, Windows, Linux, Android, iPhone, iPad and the web.

Adobe Acrobat covers the same editing, signing and redaction jobs, but it is closed source. DartPDF publishes its code and works offline.

The Mac download is a Universal disk image for Apple silicon and Intel and needs macOS 12 or later. It is ad-hoc signed and not notarized, so Gatekeeper asks you to allow it on first launch.

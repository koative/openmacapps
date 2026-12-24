---
name: OffPDF
summary: An offline PDF toolbox for merging, splitting, converting, compressing, editing and OCR without uploading files.
category: Productivity
tags:
  - pdf
  - ocr
  - conversion
  - documents
  - privacy
  - pdf-tools
alternativeTo:
  - adobe-acrobat
  - pdf-xchange-editor
repository: https://github.com/McanKul/offpdf
website: https://offpdf.com
license: MIT
licenseUrl: https://github.com/McanKul/offpdf/blob/main/LICENSE
download: https://github.com/McanKul/offpdf/releases
macos: "11"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/McanKul/offpdf
  - https://github.com/McanKul/offpdf/blob/main/LICENSE
  - https://github.com/McanKul/offpdf/releases
  - https://offpdf.com
  - https://github.com/McanKul/offpdf/blob/main/PRIVACY.md
  - https://github.com/McanKul/offpdf/releases/tag/v0.6.0
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/McanKul/offpdf/main/src-tauri/icons/icon.icns
    credit: OffPDF contributors
    license: MIT repository asset; OffPDF name and icon retained by the project
---

Drop a PDF into OffPDF to merge, split, reorder, crop or compress it without sending it to a website. Every job writes a new file and leaves the original untouched.

- Convert Office files and HTML to PDF, or export a PDF as images, text or Office documents.
- Make scans searchable with OCR.
- Add or remove password protection, repair damaged files and edit metadata.
- Stamp, sign, watermark, number pages, compare two PDFs or lay them out as booklets.

The editing canvas lets you change existing paragraphs, move and resize photos, fill form fields and add notes or highlights. It refuses edits it cannot verify, including text in scanned, signed or encrypted PDFs. XFA forms are unsupported, and covering text with an image does not redact it.

If you are leaving Adobe Acrobat, note that OffPDF has no account and no cloud component. The developer says nothing is tracked. Recent job details, output paths and preferences are kept on your Mac, and you can clear temporary files from Settings.

The Mac download is signed, notarized and built for Apple silicon on macOS 11 or later. It includes qpdf, Poppler and Tesseract. Install LibreOffice separately if you want the Office or PDF/A conversions. Intel Macs have no published package and need a build from source. The desktop app is free and MIT licensed; the separate iPhone app is proprietary.

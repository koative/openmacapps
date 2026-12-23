---
name: "Paperwing"
summary: "Edits, signs, scans, fills and converts PDFs offline in a tabbed workspace laid out like Acrobat, with over 100 tools."
category: "Productivity"
tags:
  - pdf
  - pdf-tools
  - documents
  - ocr
  - cross-platform
alternativeTo:
  - adobe-acrobat
  - bluebeam
repository: "https://github.com/rohanvijaykumar/paperwing"
website: "https://paperwingapp.com"
license: "AGPL-3.0"
licenseUrl: "https://github.com/rohanvijaykumar/paperwing/blob/main/LICENSE"
download: "https://github.com/rohanvijaykumar/paperwing/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/rohanvijaykumar/paperwing"
  - "https://github.com/rohanvijaykumar/paperwing/blob/main/LICENSE"
  - "https://github.com/rohanvijaykumar/paperwing/releases/tag/v1.3.1"
  - "https://paperwingapp.com"
  - "https://www.adobe.com/acrobat.html"
assets:
  - path: ./assets/icon.png
    source: https://github.com/rohanvijaykumar/paperwing/blob/main/desktop/build/icon-mac.png
    credit: Paperwing contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Paperwing opens PDFs in tabs and puts an All tools panel beside them. If you have used Adobe Acrobat, the layout and many keyboard shortcuts will look familiar, without the account or subscription. Everything runs on your computer, offline too.

You can change text and images on the page, then mark it up with highlights, comments, shapes, stamps and measurements. Redaction removes what lies under the box. Form fields take typing, and their scripts run in a sandbox so totals and dates work. More than 100 tools open in a side panel and write a new file instead of changing the original:

- convert, compress, merge, split and reorder pages;
- OCR to make scans searchable;
- protect, watermark and compare documents;
- sign with a Digital ID from the macOS Keychain, a smart card or a USB token, with signatures that validate in Acrobat.

Scanning works with Image Capture devices and with network scanners that need no driver. A crop box, both-sides scanning and cleanup of blank pages come before the PDF is made.

The PDF work comes from BentoPDF, another open-source project, kept unchanged inside an Electron app. Paperwing has separate builds for Apple silicon and Intel and needs macOS 13 or later. Version 1.3.1 is not code-signed or notarized, so macOS warns on first launch.

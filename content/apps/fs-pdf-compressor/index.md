---
name: "FS PDF Compressor"
summary: "Drag-and-drop PDF compressor that runs Ghostscript locally, so your files never leave the Mac."
category: "Productivity"
tags:
  - pdf
  - compression
  - files
  - cross-platform
repository: "https://github.com/gitlares/fs-pdf-compressor"
website: "https://gitlares.github.io/fs-pdf-compressor/"
license: "AGPL-3.0"
licenseUrl: "https://github.com/gitlares/fs-pdf-compressor/blob/main/LICENSE"
download: "https://github.com/gitlares/fs-pdf-compressor/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/gitlares/fs-pdf-compressor"
  - "https://github.com/gitlares/fs-pdf-compressor/blob/main/LICENSE"
  - "https://github.com/gitlares/fs-pdf-compressor/releases"
  - "https://gitlares.github.io/fs-pdf-compressor/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/gitlares/fs-pdf-compressor/releases/download/v1.0.16/FS-PDF-Compressor-1.0.16-arm64.dmg
    credit: FS PDF Compressor contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Drop PDFs or a folder onto the window, drop PDFs onto the optional Drop Zone, or use the Finder Quick Action on selected PDFs. The app bundles Ghostscript internally, so you do not need Homebrew or a separate install. By default it replaces the original only when the output is smaller, or you can toggle Keep original to save a separate copy.

- Uses Balanced compression by default, alongside Preserve, Maximum, and an optional Smart scans profile for high-resolution black-and-white documents.
- Converts high-confidence, page-sized monochrome scans to 1-bit encoding while keeping native text, vectors, and color marks untouched.
- Keeps the Drop Zone accessible across every virtual desktop without polling the filesystem, and supports optional launch at login.
- Remembers your Keep original choice and Drop Zone position between launches.

The Mac build needs macOS 14 or later on Apple silicon and runs under the AGPL-3.0 license. It is Developer ID signed and notarized by Apple, so Gatekeeper opens it normally. The latest release tag on GitHub carries only Linux files, while the macOS DMG remains on the previous release. Building from source requires Homebrew and Python 3.12.

PDFs never leave your computer, and there are no accounts, analytics, or telemetry. Network access is limited to documented update checks and links you open.

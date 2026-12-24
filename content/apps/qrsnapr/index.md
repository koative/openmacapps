---
name: "QrSnapr"
summary: "Decodes QR code images and copies the URL they contain to the clipboard."
category: "Utilities"
tags:
  - qr-code
  - clipboard
  - menu-bar
  - ocr
repository: "https://github.com/daggy1234/QrSnapr"
website: "https://github.com/daggy1234/QrSnapr"
license: "AGPL-3.0"
licenseUrl: "https://github.com/daggy1234/QrSnapr/blob/main/LICENSE"
download: "https://github.com/daggy1234/QrSnapr/releases/latest"
macos: "13.5"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/daggy1234/QrSnapr"
  - "https://github.com/daggy1234/QrSnapr/blob/main/LICENSE"
  - "https://github.com/daggy1234/QrSnapr/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/daggy1234/QrSnapr/releases/download/v1.0.0/QrSnapr-arm64.zip"
    credit: "Arnav Jindal (QrSnapr)"
    license: "AGPL-3.0; upstream app icon, trademarks retained"
---

When you receive a QR code as an image file, QrSnapr reads it and puts the web address on your clipboard. You can paste the link straight into a browser instead of reaching for your phone.

QrSnapr sits in the menu bar and is built with SwiftUI. It relies on the Keyboard Shortcuts package. The README notes that it turns QR code images into URLs on your computer. The repository also includes GitHub Actions workflows that compile unsigned copies without an Apple Developer account and package them as zip and DMG files.

QrSnapr needs macOS 13.5 or later, and the release ships separate zip archives for Apple silicon and Intel Macs. The build is neither signed nor notarized. macOS Gatekeeper blocks the first launch. Right-click or Control-click the app, pick Open, and confirm in the dialog; after that, QrSnapr opens normally.

The project is licensed under AGPL-3.0, and the last commit and release both date from April 2025.

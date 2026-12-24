---
name: "Mactokio"
summary: "Generates TOTP and HOTP codes offline with AES-256 hardware-bound encryption, camera QR import, and no cloud sync."
category: "Privacy & security"
tags:
  - two-factor
  - encryption
  - security
alternativeTo:
  - google-authenticator
  - authy
repository: "https://github.com/dalirnet/mactokio"
website: "https://github.com/dalirnet/mactokio"
license: "MIT"
licenseUrl: "https://github.com/dalirnet/mactokio/blob/main/LICENSE"
download: "https://github.com/dalirnet/mactokio/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/dalirnet/mactokio"
  - "https://github.com/dalirnet/mactokio/blob/main/LICENSE"
  - "https://github.com/dalirnet/mactokio/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/dalirnet/mactokio/main/Resources/AppIcon.icns"
    credit: "dalirnet"
    license: "MIT; upstream app icon (converted from .icns to PNG), trademarks retained"
---

Point your Mac's webcam at the export QR code on your phone to move two-factor sign-in accounts over without taking a screenshot or sending a file. Mactokio tracks the code across multiple frames before saving it, then encrypts it immediately. You can also import a QR image or text file, or paste an otpauth:// URI or QR screenshot from the clipboard.

Once imported, it generates TOTP and HOTP codes with SHA-1, SHA-256, or SHA-512 algorithms. It supports standard otpauth:// URIs and Google Authenticator bulk migration exports. As an offline alternative to Authy, it requires no account and skips cloud sync completely.

- Locks your codes behind Touch ID or your device password on every launch.
- Auto-locks displayed codes after 3 cycles and offers one-tap clipboard copy.
- Encrypts stored secrets with AES-256 using a key derived from your device's hardware UUID via SHA-256.
- Sets POSIX permissions of 700 and 600 on its encrypted storage files.

Mactokio needs macOS 13 or later and ships as a universal binary for Intel and Apple silicon Macs. On first launch, you need to right-click the app and choose Open to bypass Gatekeeper. The README states that it has zero network access and no telemetry.

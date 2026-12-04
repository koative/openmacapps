---
name: "GlassOTP"
summary: "Keeps TOTP, HOTP and Steam Guard codes in the menu bar, with secrets in the Keychain and Touch ID locks."
category: "Privacy & security"
tags:
  - two-factor
  - authentication
  - security
  - menu-bar
  - privacy
  - offline
alternativeTo:
  - google-authenticator
  - authy
repository: "https://github.com/Croakieee/GlassOTP"
website: "https://github.com/Croakieee/GlassOTP"
license: "MIT"
licenseUrl: "https://github.com/Croakieee/GlassOTP/blob/main/LICENSE"
download: "https://github.com/Croakieee/GlassOTP/releases/latest"
macos: "11.7"
arch: both
notarized: true
freeDownload: true
homebrew: "croakieee/tap/glassotp"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Croakieee/GlassOTP"
  - "https://github.com/Croakieee/GlassOTP/blob/main/LICENSE"
  - "https://github.com/Croakieee/GlassOTP/releases/latest"
  - "https://github.com/Croakieee/homebrew-tap"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Croakieee/GlassOTP/blob/main/Media.xcassets/AppIcon.appiconset/mac-512x512@2x.png
    credit: GlassOTP contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

GlassOTP shows your two-factor codes from the menu bar. Click the icon or press Option-Command-O, type to filter, and press Return to copy a code and jump back to the app you were in. In the last seconds of a period the next code appears, so you can copy it without waiting.

It handles time-based TOTP, counter-based HOTP and Steam Guard codes. Accounts come in from QR codes in an image, a PDF, the camera or anywhere on screen; pressing the shortcut twice lets you select a QR code on screen and add it in one go.

- Import reads exports from Google Authenticator, 2FAS, Aegis, Authenticator Pro, Proton Authenticator, Ente Auth, Bitwarden, 1Password, KeePassXC and Steam Desktop Authenticator.
- Touch ID can lock the whole list or single protected tokens, and is always required to show a secret or export a backup.
- Backups are password-encrypted, and a printable paper backup carries a QR code for each account.
- Recovery codes for a site can be kept next to its token.
- A Shortcuts action returns a code on macOS 13 and later, off until you allow it.

Secrets live in the macOS Keychain, not in plain files, and the app makes no network connections. Deleted tokens wait 30 days in Recently Deleted. GlassOTP requires macOS 11.7 or later and ships as a Universal build with a Developer ID signature and Apple's notarization.

---
name: "NotchOTP"
summary: "Shows TOTP two-factor codes below the MacBook notch from one shortcut, storing secrets in the macOS Keychain."
category: "Productivity"
tags:
  - two-factor
  - menu-bar
  - keyboard-shortcuts
  - passwords
alternativeTo:
  - google-authenticator
  - authy
repository: "https://github.com/Photon94/NotchOTP"
website: "https://github.com/Photon94/NotchOTP"
license: "MIT"
licenseUrl: "https://github.com/Photon94/NotchOTP/blob/main/LICENSE"
download: "https://github.com/Photon94/NotchOTP/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Photon94/NotchOTP"
  - "https://github.com/Photon94/NotchOTP/blob/main/LICENSE"
  - "https://github.com/Photon94/NotchOTP/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Photon94/NotchOTP/main/scripts/AppIcon.icns"
    credit: "Evgenii Shkurin"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Control+Option+Space to drop your two-factor codes out of the MacBook notch without opening a browser. Type to search, step between accounts with Tab, and press Enter to copy the active code and return to your previous app.

On displays without a notch, the panel opens top-centered on whichever screen holds the pointer. NotchOTP is also installable with Homebrew (`brew install --cask photon94/tap/notchotp`), and the release DMG and ZIP are Developer ID signed and notarized with stapled tickets.

- TOTP support covers SHA-1, SHA-256, and SHA-512 with 6 or 8 digits and a configurable 1 to 3600 second period.
- Accounts import manually, via `otpauth://` links, or from a QR code image file using Apple Vision.
- Interface languages include English, Russian, Simplified Chinese, German, French, and Hindi, switching live without changing account data.
- Clipboard entries are marked concealed, transient, and local-only, then cleared when the code expires if unchanged.

The Apple silicon build requires macOS 13 or later and accurate system time. It does not handle HOTP, Steam Guard, cloud sync, secret export, or Google Authenticator migration batches. Account secrets stay in macOS Keychain, and the developer notes the app makes no network requests, includes no analytics, and needs no camera or screen recording permission.

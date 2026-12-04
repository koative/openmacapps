---
name: "Ravenpass"
summary: "Stores passwords, passkeys, two-factor codes, cards and notes in a local encrypted vault and fills them through macOS AutoFill."
category: "Privacy & security"
tags:
  - password-manager
  - passkeys
  - two-factor
  - encryption
  - local-first
  - security
alternativeTo: ["1password"]
repository: "https://github.com/dortanes/ravenpass"
website: "https://ravenpass.org"
license: "GPL-3.0"
licenseUrl: "https://github.com/dortanes/ravenpass/blob/main/LICENSE"
download: "https://github.com/dortanes/ravenpass/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/dortanes/ravenpass"
  - "https://github.com/dortanes/ravenpass/blob/main/LICENSE"
  - "https://github.com/dortanes/ravenpass/blob/main/LICENSE-EXCEPTION"
  - "https://github.com/dortanes/ravenpass/releases/latest"
  - "https://ravenpass.org"
  - "https://1password.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dortanes/ravenpass/blob/main/apps/desktop/build/appicon.png
    credit: Ravenpass contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Ravenpass keeps passwords, passkeys, two-factor codes, payment cards, identities with document scans, secure notes and crypto wallet seeds in one encrypted vault file. On macOS 15 and later you turn it on under AutoFill and Passwords in System Settings, and it then fills logins, passkeys and codes in any app or browser through the system's own autofill.

The vault can live on the Mac only, or in a cloud drive folder so the Android app opens the same file. Every item is encrypted with XChaCha20-Poly1305 before it is written, and unlocking is tied to the Mac's Secure Enclave, so Touch ID or a PIN opens it.

- A generator makes passwords or passphrases, with an optional history.
- Optional breach checks send only the first five characters of each password's hash.
- Deleted items wait in a trash for 30 days, and automatic encrypted backups go to a folder you choose.
- A 24-word recovery key can be printed or saved.
- Imports from other password managers, then merges duplicates.

1Password keeps vaults on its own servers and needs an account. Ravenpass has no account or server, and nobody can reset a vault you lose. A Chrome extension adds card filling at checkout and asks the desktop app for each secret. The project is in beta, and the developer advises keeping a backup. The Mac app needs Apple silicon and macOS 13 or later, while AutoFill needs macOS 15. The download is notarized by Apple.

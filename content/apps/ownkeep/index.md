---
name: "OwnKeep"
summary: "Keeps passwords, ID scans, contracts, notes, todos and finance snapshots in one offline encrypted vault with a search bar."
category: "Privacy & security"
tags:
  - password-manager
  - encryption
  - offline
  - notes
  - snippets
  - local-first
repository: "https://github.com/ownkeep-app/ownkeep"
website: "https://ownkeep.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/ownkeep-app/ownkeep/blob/main/LICENSE"
download: "https://github.com/ownkeep-app/ownkeep/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ownkeep-app/ownkeep"
  - "https://github.com/ownkeep-app/ownkeep/blob/main/LICENSE"
  - "https://github.com/ownkeep-app/ownkeep/blob/main/SECURITY.md"
  - "https://github.com/ownkeep-app/ownkeep/releases/latest"
  - "https://ownkeep.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ownkeep-app/ownkeep/blob/main/src-tauri/icons/icon.png
    credit: OwnKeep contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

OwnKeep puts the things you cannot afford to lose into one encrypted file on your Mac: logins, scans of passports and ID cards, certificates, contracts, receipts and private notes. Press Shift-Command-Space anywhere, type a few letters, and a search bar ranks matches by how often you use them; a shortcut copies the password or fills in a saved command.

The vault is sealed with XChaCha20-Poly1305 under a key derived from your master password with Argon2id, and attached files are encrypted the same way. Copied secrets go to the clipboard marked as concealed, so clipboard history tools skip them, and they clear after a while.

- Passwords with categories and one-click copy of usernames and passwords.
- Files preview in place, and expired documents are flagged.
- Markdown notes, todos with recurrence, and an event tracker for things that unfold over days.
- Finance snapshots with per-category totals and a net-worth trend.
- Command snippets with placeholders that ask for values before copying.

Nothing syncs and there is no account. You take a backup yourself as one encrypted .okbak file and restore it on another Mac, and a 12-word Emergency Kit unlocks the vault if you forget the password. The developer states that no outside firm has audited the code. OwnKeep requires macOS 13 or later and ships as a Universal build with a Developer ID signature and Apple's notarization.

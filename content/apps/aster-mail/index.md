---
name: "Aster Mail"
summary: "Reads and sends mail for an Aster account, with end-to-end encryption between Aster users and OpenPGP for outside addresses."
category: "Internet"
tags:
  - email
  - encryption
  - privacy
  - cross-platform
repository: "https://github.com/Aster-Privacy/Aster-Mail"
website: "https://astermail.org"
license: "AGPL-3.0"
licenseUrl: "https://github.com/Aster-Privacy/Aster-Mail/blob/main/LICENSE"
download: "https://github.com/Aster-Privacy/Aster-Mail/releases/latest"
macos: "10.15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Aster-Privacy/Aster-Mail"
  - "https://github.com/Aster-Privacy/Aster-Mail/blob/main/LICENSE"
  - "https://github.com/Aster-Privacy/Aster-Mail/releases/tag/v1.4.92"
  - "https://github.com/Aster-Privacy/aster-ui"
  - "https://astermail.org/privacy"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Aster-Privacy/Aster-Mail/blob/main/src-tauri/icons/1024x1024.png
    credit: Aster Mail contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Aster Mail is the desktop app for Aster, an encrypted email service run from Germany. You sign in with an Aster account, which you can create on the service's website without a phone number or recovery address. The app then reads, writes and searches your mailbox. It connects only to Aster's own servers, so it cannot open mailboxes at other providers.

Messages between two Aster users are encrypted on your Mac, subject lines included. The key exchange combines the post-quantum ML-KEM-768 with classic P-256, so recorded traffic stays protected if quantum computers arrive later. Mail to an outside address is encrypted with OpenPGP when the recipient has published a key, and otherwise goes out readable.

Some limits come from how mail works. Incoming mail from outside Aster that is not already encrypted arrives readable on Aster's servers, which filter spam and then encrypt it with your key for storage. Senders, recipients and timestamps stay visible to the servers so mail can be delivered. Your private keys sit on the servers in a vault locked by a key derived from your password.

Your keys can be exported for GPG or any other OpenPGP client. Publishing your public key through WKD or keyservers is off until you turn it on in Settings.

The desktop app is built with Tauri from this repository and the shared aster-ui components, both under the AGPL. Version 1.4.92 for macOS is a Universal build for Apple silicon and Intel that needs macOS 10.15 or later. It is signed and notarized, and it updates itself through GitHub Releases.

---
name: "rPGP"
summary: "Manages OpenPGP keys and encrypts, decrypts, signs and verifies files or text from one window."
category: "Privacy & security"
tags:
  - encryption
  - security
  - certificates
  - cross-platform
repository: "https://github.com/jzbz/rpgp"
website: "https://rpgp.app/"
license: "MIT"
licenseUrl: "https://github.com/jzbz/rpgp/blob/master/LICENSE"
download: "https://github.com/jzbz/rpgp/releases/latest"
freeDownload: true
macos: "11"
arch: both
notarized: true
homebrew: jzbz/tap/rpgp
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/jzbz/rpgp"
  - "https://github.com/jzbz/rpgp/blob/master/LICENSE"
  - "https://github.com/jzbz/rpgp/releases/tag/v0.1.7"
  - "https://rpgp.app/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jzbz/rpgp/releases/download/v0.1.7/rpgp-v0.1.7-macos-universal.zip
    credit: rPGP contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

rPGP keeps your OpenPGP certificates in a list and does the usual jobs from there. Create a key pair, import a colleague's key, then encrypt a file or a piece of text to them. Decrypting and checking signatures work the same way, and no `gpg` command is involved.

The model is Kleopatra, the certificate manager from the KDE desktop. rPGP covers its common tasks:

- creating, importing, exporting and revoking keys
- finding keys on a keyserver or through a mail domain, and publishing your own
- certifying that a key belongs to someone, fully or partly
- signing and decrypting with a key on a smartcard

Two labels sit next to each certificate, and the difference matters. One says whether the key is sound, meaning not expired or revoked. The other says whether anyone you trust has confirmed the owner's name. A stranger's key can pass the first test and fail the second.

The app is young. Its author writes that nobody else has relied on it in earnest yet. It is built on Sequoia with cryptography written in Rust, a backend Sequoia itself marks as experimental. That backend does not promise constant-time operation, so it leaks more through timing than other builds and is a poor choice on a shared computer. Messages compressed with BZip2 cannot be opened.

The Mac download is notarized, runs on Apple silicon and Intel, and needs macOS 11 or later. Linux and Windows versions are available too.

---
name: "Cloaker"
summary: "Password-based file encryption: drop a file on the window, choose a password and save the encrypted copy."
category: "Privacy & security"
tags:
  - encryption
  - files
  - drag-and-drop
  - cross-platform
repository: https://github.com/spieglt/Cloaker
website: https://github.com/spieglt/Cloaker
license: GPL-3.0
licenseUrl: https://github.com/spieglt/Cloaker/blob/master/LICENSE
download: https://github.com/spieglt/Cloaker/releases
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/spieglt/Cloaker
  - https://github.com/spieglt/Cloaker/blob/master/LICENSE
  - https://github.com/spieglt/Cloaker/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/spieglt/Cloaker/master/gui/assets/macCloakerLogo.icns
    credit: "spieglt (Cloaker author)"
    license: "GPL-3.0 repository asset; Cloaker name and icon retained by the author"
---

Drop a file onto the window, pick a password, and choose where to save the encrypted copy. To decrypt, drop the encrypted file back onto the window, enter the same password, and pick an output location.

Cloaker uses libsodium's XChaCha20-Poly1305 secretstream format with Argon2id key derivation at interactive limits. Version 5.0 rewrote the program in pure Rust with an egui interface, replacing the Qt/C++ GUI and C library. The Mac release provides both a self-contained app bundle and a command-line tool (`cloaker_cli-macos`), and you can build from source with `cargo build --release`.

- Versions 4 and 5 share the same file format and read each other's encrypted files.
- Earlier versions before 4 cannot decrypt files created by version 4 or 5.
- Files from version 1.0 or 1.1 must keep the `.cloaker` extension to decrypt.
- A static web and mobile port, Cloaker.js at cloaker.mobi, reads and writes the same format.

Losing or forgetting your password means your encrypted data cannot be recovered. Keep a copy in a password manager or another secure backup. The source tests verify every supported format against libsodium.

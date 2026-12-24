---
name: "VeraCrypt"
summary: "Free disk encryption for encrypted volumes and container files, based on TrueCrypt."
category: "Privacy & security"
tags:
  - encryption
  - privacy
  - security
repository: "https://github.com/veracrypt/VeraCrypt"
website: "https://veracrypt.jp"
license: "Apache-2.0 AND LicenseRef-TrueCrypt-3.0"
sourceAvailability: "source-available"
licenseNotes: "License.txt says VeraCrypt is multi-licensed under the Apache License 2.0 and the TrueCrypt License version 3.0, with both texts included. The TrueCrypt License allows use and redistribution, but a modified version may not use the TrueCrypt name or confusingly similar names. A modified version must also remove TrueCrypt names, logos and graphics, carry the TrueCrypt attribution notice, and keep its complete source publicly available. The VeraCrypt name, logo and trademarks are not licensed. The combined terms are not an OSI open-source licence."
licenseUrl: "https://github.com/veracrypt/VeraCrypt/blob/master/License.txt"
download: "https://github.com/veracrypt/VeraCrypt/releases/latest"
notarized: true
homebrew: "veracrypt"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/veracrypt/VeraCrypt"
  - "https://github.com/veracrypt/VeraCrypt/blob/master/License.txt"
  - "https://github.com/veracrypt/VeraCrypt/releases"
  - "https://veracrypt.jp"
  - "https://veracrypt.jp/en/Downloads.html"
  - "https://veracrypt.jp/en/VeraCrypt%20Volume.html"
  - "https://veracrypt.jp/en/Hidden%20Volume.html"
  - "https://veracrypt.jp/en/System%20Encryption.html"
  - "https://veracrypt.jp/en/Encryption%20Algorithms.html"
  - "https://formulae.brew.sh/cask/veracrypt"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/veracrypt/VeraCrypt/master/src/Resources/Icons/VeraCrypt.icns"
    credit: "VeraCrypt contributors (IDRIX)"
    license: "Apache-2.0 AND LicenseRef-TrueCrypt-3.0; upstream app icon, trademarks retained"
---

VeraCrypt keeps files in an encrypted volume that you mount with a password or key file and then use like any other drive. The volume can be a single container file, or a whole partition, external disk or USB stick. Dismount it and the contents stay encrypted.

Encryption uses AES, Serpent, Twofish, Camellia or Kuznyechik, alone or in cascades of two or three. You can also create a hidden volume inside another one. It is meant for situations where someone forces you to reveal a password.

Encrypting the drive the operating system boots from is documented for Windows only, so on a Mac FileVault remains the tool for that job. VeraCrypt is based on TrueCrypt 7.1a with security changes.

The Mac version requires Monterey 12 or later and a FUSE layer. There are two downloads: one for macFUSE and one for FUSE-T, which the project recommends on Apple silicon. Install that layer before VeraCrypt. The Homebrew cask pulls in macFUSE.

The license combines Apache 2.0 with TrueCrypt 3.0 terms. A modified version cannot use the VeraCrypt or TrueCrypt names, and it has to keep its source public.

---
name: "Secretive"
summary: "Keeps SSH keys in the Mac's Secure Enclave or on a smart card, with Touch ID approval and a notice each time a key is used."
category: "Privacy & security"
tags:
  - ssh
  - security
  - encryption
  - developer-utilities
  - native
repository: https://github.com/maxgoedjen/secretive
website: https://secretive.dev
license: "MIT"
licenseUrl: https://github.com/maxgoedjen/secretive/blob/main/LICENSE
download: https://github.com/maxgoedjen/secretive/releases
macos: "15"
homebrew: "secretive"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/maxgoedjen/secretive
  - https://github.com/maxgoedjen/secretive/blob/main/LICENSE
  - https://github.com/maxgoedjen/secretive/releases
  - https://secretive.dev
  - https://github.com/maxgoedjen/secretive/blob/main/FAQ.md
  - https://github.com/maxgoedjen/secretive/releases/tag/v4.1.0
assets:
  - path: ./assets/icon.png
    source: https://github.com/maxgoedjen/secretive/releases/download/v4.0.0/Secretive.zip
    credit: "Max Goedjen"
    license: "MIT; app icon from the official release bundle, trademarks retained"
---

Create a key in Secretive, point `ssh` or Git at its agent, and approve each signature as it happens. The private key is generated inside the Secure Enclave and cannot be exported, so malware cannot copy a key file from your disk.

You can require Touch ID or Apple Watch approval before a key is used, and a notification tells you when something accesses it. Version 4 adds first-class SSH certificates, a view of pending requests, and settings for handling several requests at once. Version 4.1 makes ECDSA P384 the default key type. The enclave cannot hold RSA keys.

Tools that respect `SSH_AUTH_SOCK` work directly, including the `ssh` and `git` command-line programs. Other Git clients may need extra setup. Agent forwarding is supported, and remote use of a key still has to be authenticated through Secretive. Macs without a Secure Enclave can sign with a smart card such as a YubiKey.

Plan for one limit before you switch: enclave keys cannot be backed up, imported or moved. A new Mac means new keys, which you then add to every server and service again.

Version 4 needs macOS 15 or later. Builds are produced by GitHub Actions with artifact attestations, so you can compare a download against the build log. The app contacts GitHub's releases API to check for updates.

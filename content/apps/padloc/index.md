---
name: Padloc
summary: An end-to-end encrypted password manager for individuals and teams, usable with the hosted service or your own server.
category: Privacy & security
tags:
  - passwords
  - password-manager
  - encryption
  - self-hosted
  - cross-platform
alternativeTo:
  - 1password
  - lastpass
  - dashlane
repository: https://github.com/padloc/padloc
website: https://padloc.app
license: AGPL-3.0
licenseUrl: https://github.com/padloc/padloc/blob/main/LICENSE.txt
download: https://github.com/padloc/padloc/releases
arch: both
freeDownload: true
homebrew: "padloc"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/padloc/padloc
  - https://github.com/padloc/padloc/blob/main/LICENSE.txt
  - https://github.com/padloc/padloc/releases
  - https://padloc.app
  - https://formulae.brew.sh/cask/padloc
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/padloc/padloc/main/assets/app-icon.png
    credit: Padloc contributors
    license: AGPL-3.0 repository asset; Padloc name and logo retained by the project
---

Sync passwords, notes, one-time-password secrets, and files in end-to-end encrypted vaults across your Mac, phone, browser, and web client. Groups control who sees shared vaults inside an organization. Unlike 1Password, Padloc publishes its server code, so you can host your own instance instead of using the hosted service.

The desktop app runs on Tauri with native menus, automatic updates, and separate Apple silicon and Intel DMGs on GitHub. The Safari extension requires Safari 16.4 or newer on macOS, and biometric unlock works in Chromium, Firefox 150 or newer, and Safari with Touch ID.

You can import Bitwarden exports while keeping one-time-password fields. Backup files still omit attachments, but exporting an encrypted backup no longer damages existing vault attachments. Organizations using SCIM must disable and re-enable SCIM after upgrading to rotate tokens, then update the identity provider with the new token.

The community code is AGPL-3.0. The enterprise directory, which holds the admin portal and the enterprise server, has its own license, and community builds do not need it. Your vaults sync through either Padloc's hosted service or your own server.

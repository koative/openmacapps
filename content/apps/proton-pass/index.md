---
name: "Proton Pass"
summary: "Proton's end-to-end encrypted password manager for logins, passkeys, notes and cards, with email aliases and sync."
category: "Privacy & security"
tags:
  - password-manager
  - passwords
  - passkeys
  - encryption
  - cross-platform
alternativeTo:
  - 1password
  - lastpass
  - dashlane
repository: https://github.com/ProtonMail/WebClients
website: https://proton.me/pass
license: "GPL-3.0"
licenseUrl: https://github.com/ProtonMail/WebClients/blob/main/LICENSE
download: https://proton.me/pass/download/macos
homebrew: "proton-pass"
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/ProtonMail/WebClients/tree/main/applications/pass-desktop
  - https://github.com/ProtonMail/WebClients/blob/main/LICENSE
  - https://github.com/ProtonMail/WebClients/blob/main/applications/pass-desktop/package.json
  - https://proton.me/pass/download/macos
assets:
  - path: ./assets/icon.png
    source: https://github.com/ProtonMail/WebClients/blob/main/applications/pass-desktop/assets/logo.icns
    credit: "Proton AG"
    license: "GPL-3.0; upstream project asset, Proton AG trademarks retained"
---

Keep your logins, passkeys, secure notes and cards in end-to-end encrypted vaults, and let the app generate a strong password for each site. Proton Pass syncs them with your other devices and browsers.

- Creates hide-my-email aliases, so a site never sees your real address.
- Flags passwords that are weak or used more than once.
- Keeps the vault available on the Mac when you are offline.
- Unlocks with biometrics.

You need a Proton account, and the encrypted vault is stored on Proton's servers. You cannot point the app at a server of your own.

The free plan includes unlimited logins and devices, while features such as more aliases and the built-in authenticator belong to paid plans.

Unlike 1Password, the app publishes its code under the GPL-3.0 license. The source of the desktop app is in Proton's WebClients repository, next to Proton Mail, Calendar and Drive, under `applications/pass-desktop`. That repository has no Mac installer. Download the app from proton.me or install the `proton-pass` Homebrew cask.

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

Managing logins, passkeys, notes, and cards through Proton Pass keeps them end-to-end encrypted with email aliases and sync. Unlike 1Password, its code is open source under the GPL-3.0 license.

- Covers logins, passkeys, notes, cards, email aliases, and sync across devices.
- Shares the `ProtonMail/WebClients` monorepo with Proton Mail, Calendar, Drive, Account, VPN, Wallet, Lumo, and Meet.
- Uses pnpm workspaces with unified versioning and a shared dependency catalog across packages.
- Starts from source with `pnpm install` and `pnpm --filter`, requiring Node.js, pnpm, and Git.

This GitHub repository hosts the web client source code and tooling rather than a standalone Mac installer. Its latest published release is `proton-authenticator@1.1.7` (`proton-authenticator-dist-1.1.7.tar.gz`). Installing packages enforces Node.js and pnpm version floors via `engine-strict=true` in `.npmrc`, with `.node-version` and `.nvmrc` for version managers, and the project invites translations through Proton's translation community. The free plan includes unlimited logins and devices, while features such as more aliases and the built-in authenticator belong to paid plans.

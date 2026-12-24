---
name: "Ente Auth"
summary: "A two-factor authenticator for TOTP codes with optional end-to-end encrypted backup and sync across devices."
category: "Privacy & security"
tags:
  - two-factor
  - encryption
  - sync
  - offline
  - cross-platform
alternativeTo:
  - google-authenticator
  - authy
repository: https://github.com/ente/ente/tree/main/mobile/apps/auth
website: https://ente.com/auth/
license: "AGPL-3.0"
licenseUrl: https://github.com/ente/ente/blob/main/LICENSE
download: https://github.com/ente/ente/releases?q=tag%3Aauth-v4
homebrew: "ente-auth"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/ente/ente/tree/main/mobile/apps/auth
  - https://github.com/ente/ente/blob/main/LICENSE
  - https://github.com/ente/ente/releases?q=tag%3Aauth-v4
  - https://apps.apple.com/us/app/ente-authenticator/id6444121398
  - https://ente.com/auth/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/ente/ente/main/mobile/apps/auth/assets/generation-icons/icon-macos.png
    credit: "Ente"
    license: "AGPL-3.0; upstream project asset, trademarks retained"
---

Scan a QR code or type in a setup key, and Ente Auth shows the six-digit code that a website asks for at sign-in. The next code appears beside the current one, which helps when the timer is about to run out. Codes can be searched, pinned, tagged and given notes.

You can use it offline with no account. If you sign up for a free one, your codes are backed up and synced between devices, encrypted end to end before they leave the Mac. Ente says its cryptography has been audited by an outside firm. Unlike Google Authenticator, the app has a desktop version, and all of its code is public under AGPL-3.0.

- Bulk import brings in tokens from other authenticator apps, and you can export them again.
- A single code can be shared with someone through a link.
- The same app runs on iPhone, Android, Windows and Linux.
- The website auth.ente.com shows your codes, but adding or changing them needs the app.

The Mac app is on GitHub Releases, in the repository that also holds Ente's photo service. Apple silicon Macs can install the iPhone version from the App Store instead.

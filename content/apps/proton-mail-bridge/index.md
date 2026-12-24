---
name: "Proton Mail Bridge"
summary: "Runs a local IMAP and SMTP server so Apple Mail, Outlook or Thunderbird can use an encrypted Proton Mail account."
category: "Privacy & security"
tags: ["email", "encryption", "privacy", "cross-platform"]
repository: "https://github.com/ProtonMail/proton-bridge"
website: "https://proton.me/mail/bridge"
license: "GPL-3.0"
licenseUrl: "https://github.com/ProtonMail/proton-bridge/blob/master/LICENSE"
download: "https://proton.me/mail/bridge"
arch: both
homebrew: "proton-mail-bridge"
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/ProtonMail/proton-bridge", "https://github.com/ProtonMail/proton-bridge/blob/master/LICENSE", "https://proton.me/mail/bridge", "https://github.com/ProtonMail/proton-bridge/releases", "https://proton.me/support/operating-systems-supported-bridge"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/ProtonMail/proton-bridge/blob/master/dist/Bridge.icns", "credit": "Proton AG", "license": "GPL-3.0; Proton trademarks retained"}]
---

To read a Proton Mail account inside Apple Mail, Outlook, or Thunderbird, you run Proton Mail Bridge to host local IMAP and SMTP servers. Sign in to Bridge with your Proton Mail credentials, then add the settings shown in its window to your email client.

Your mail client syncs only while Bridge is running. Bridge enables launch at startup by default and keeps running in the background when you close the main window. It also depends on the macOS Keychain to store credentials.

Official builds include a launcher installed in an admin-protected area. That launcher checks the app signature against a hardcoded public key, enabling automatic signed updates without asking for your password. Bridge runs on both Apple silicon and Intel Macs under GPL-3.0.

Settings, the encrypted vault, logs, and message data live in `~/Library/Application Support/protonmail/bridge-v3`, while `~/Library/Caches/protonmail/bridge-v3` stores lock files. The app uses Sentry for crash reports unless you run with `PROTONMAIL_ENV=dev`. The download is free, but Bridge only works with a paid Proton plan that includes Proton Mail.

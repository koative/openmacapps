---
name: "Clipsa"
summary: "Keeps an encrypted, searchable history of what you copy and pastes any item from a keyboard picker."
category: "Productivity"
tags:
  - clipboard-manager
  - clipboard
  - encryption
  - privacy
  - snippets
  - cross-platform
alternativeTo:
  - paste
repository: "https://github.com/mordamax/clipsa"
website: "https://clipsa.dev"
license: "MIT"
licenseUrl: "https://github.com/mordamax/clipsa/blob/master/LICENSE"
download: "https://github.com/mordamax/clipsa/releases/latest"
freeDownload: true
macos: "10.13"
arch: both
notarized: true
homebrew: "mordamax/tap/clipsa"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/mordamax/clipsa"
  - "https://github.com/mordamax/clipsa/blob/master/LICENSE"
  - "https://github.com/mordamax/clipsa/releases/tag/v0.1.6"
  - "https://github.com/mordamax/clipsa/blob/master/docs/security.md"
  - "https://clipsa.dev"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/mordamax/clipsa/releases/download/v0.1.6/Clipsa_0.1.6_aarch64.dmg"
    credit: "Clipsa contributors"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Press Shift-Command-V in any app, type a few letters of something you copied earlier, and press Return to paste it where you were. Command-1 to Command-9 paste the first nine items directly. Text, formatted text, images and files all come back in their original form, or as plain text if you add Shift.

Each item is encrypted on disk with a key kept in the Mac's Keychain. Details such as the type, size and time of a copy are not encrypted, and the protection covers a stolen or backed-up database file, not malware running under your account. Touch ID can lock the history after the app has been in the background for a while.

- Copies that password managers mark as secret are never saved.
- You can exclude whole apps, or pause recording from the menu bar.
- Pinned items stay until you remove them, and snippets hold text you reuse.
- History can be limited by age and number of items.

Paste syncs its history and pinboards across your devices. Clipsa has no sync and no account: everything stays on the one Mac. Its single network request is an update check, which it asks about on first launch.

Pasting straight into another app needs the Accessibility permission. Without it, Return copies the item and takes you back, and you press Command-V yourself.

There are separate notarized downloads for Apple silicon and Intel, and the minimum is macOS 10.13. Windows and Linux versions share the same design, but on Linux the app cannot see which copies are secret. At version 0.1.6, it is an early release.

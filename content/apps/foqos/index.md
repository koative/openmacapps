---
name: "Foqos for Mac"
summary: "Blocks websites on a Mac whenever a Foqos profile is active on your iPhone, synced through iCloud."
category: "Productivity"
tags:
  - website-blocking
  - focus
  - menu-bar
  - iphone
repository: https://github.com/foqos-community/foqos
website: https://www.foqos.app/mac.html
license: "MIT"
licenseUrl: https://github.com/foqos-community/foqos/blob/main/LICENSE
download: https://www.foqos.app/mac.html
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: foqos
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/foqos-community/foqos
  - https://github.com/foqos-community/foqos/blob/main/LICENSE
  - https://github.com/foqos-community/foqos/releases/tag/mac-v0.1.7
  - https://www.foqos.app
  - https://www.foqos.app/mac.html
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/foqos-community/foqos/releases/download/mac-v0.1.7/Foqos-for-Mac-0.1.7.dmg
    credit: Foqos for Mac contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Foqos for Mac extends a focus session from your iPhone to the computer. Start a profile in the Foqos iPhone app, and the Mac blocks the websites in that profile until the session ends.

The Mac has no profiles of its own. They are made on the phone, where a session can start and stop by hand, on a timer, or by scanning an NFC tag or a QR code. The active profile travels through iCloud, so both devices must be signed in to the same account.

- The menu bar shows which profile is active, whether it is on a break or paused, and which websites are blocked.
- Blocking works through a network extension. You approve the extension and its content filter once, and the app walks you through both steps.
- Only websites are covered. Apps on the Mac stay open, even when the same profile blocks them on the phone.
- Profiles in allow mode, which permit a short list and block the rest, are not supported on the Mac.

Without the iPhone app, the Mac version has nothing to do. The phone app is free as well, and its code is in the same repository. Neither one asks for an account beyond iCloud.

Version 0.1.7 is a young universal build for macOS 14 or later, signed and notarized. Use the Mac download page, because the newest release on GitHub is usually for the iPhone and has no Mac file attached.

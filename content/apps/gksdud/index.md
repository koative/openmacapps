---
name: "gksdud"
summary: "Menu bar utility for Korean-English input switching that remaps a key to avoid delay and dropped characters."
category: "Utilities"
tags:
  - keyboard
  - input
  - languages
  - menu-bar
repository: "https://github.com/codingnoye/gksdud"
website: "https://gksdud.noye.dev/"
license: "Apache-2.0"
licenseUrl: "https://github.com/codingnoye/gksdud/blob/main/LICENSE"
download: "https://github.com/codingnoye/gksdud/releases"
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/codingnoye/gksdud"
  - "https://github.com/codingnoye/gksdud/blob/main/LICENSE"
  - "https://github.com/codingnoye/gksdud/releases"
  - "https://gksdud.noye.dev/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/codingnoye/gksdud/releases/download/v2.1.1/gksdud-2.1.1.dmg
    credit: gksdud contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tap right Command, Option, Caps Lock, or a Space shortcut to switch between Korean and English. It avoids waiting for the macOS Caps Lock delay. gksdud remaps your key to F19 and matches the previous input source shortcut, sending press and release events right away. You can assign different keys per keyboard or turn switching off for specific devices.

Before turning switching on, you must grant Accessibility permission in System Settings. The project's documentation and release notes are written in Korean, and it relies on macOS key mapping rather than installing a custom input method.

Pressing the key switches language right away. Keeping it held toggles case. English capitals stay intact after switching back. Beyond Korean and English, gksdud can cycle or assign dedicated keys for Chinese and Japanese. In Korean mode, it enters Option symbols and a backtick instead of the won sign. A CLI lets Hammerspoon, Raycast, or scripts change settings and input sources.

Version 2.3.0 adds Tailscale input-source syncing, Command switching during Parsec remote sessions, and a Shift + Space correction option. Universal Control is also supported. You can install or upgrade through Homebrew cask `codingnoye/tap/gksdud` or update in the app. Version v2.3.0 includes `SHA256SUMS`. The developer says donations paid for an Apple signing certificate.

---
name: "HoldQ"
summary: "Stops accidental quits: Command-Q closes an app only after you hold it for a second."
category: "Utilities"
tags:
  - "keyboard-shortcuts"
  - "keyboard"
  - "productivity"
repository: "https://github.com/geragarazagh/holdq"
website: "https://geragaraza.com/apps/holdq/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/holdq/blob/main/LICENSE"
download: "https://github.com/geragarazagh/holdq/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/holdq"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/holdq"
  - "https://github.com/geragarazagh/holdq/releases/tag/v0.7"
  - "https://geragaraza.com/apps/holdq/"
  - "https://github.com/geragarazagh/holdq/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/holdq/blob/main/skills/holdq/SKILL.md"
  - "https://github.com/geragarazagh/holdq/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/holdq/blob/main/docs/icon.png", "credit": "HoldQ contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

A slip from Command-W to Command-Q closes the whole app. With HoldQ running, a short press does nothing except show a ring, and the app quits once you have held the keys for one second. Let go earlier and it stays open.

There is nothing to set up. The time is fixed, there is no list of excluded apps, and the small window holds little more than the switch for opening at login. If you want another duration, it is one number in the source, and the build needs only the Command Line Tools from Apple.

- The key follows the keyboard layout, so it works where Q sits elsewhere.
- When an app is keeping the Mac awake, for a call or an export, the sign says that it is busy.
- While a remote desktop or a virtual machine is in front, Command-Q goes straight to it.

HoldQ asks for no permissions at all, neither Accessibility nor Input Monitoring. It covers the keyboard shortcut only: choosing Quit from a menu or from the Dock works as before. `holdq-cli status` tells you in Terminal whether protection is active, and a separate edition runs without a window.

Version 0.7 needs an Apple silicon Mac with macOS 13 or later, and the build is signed and notarized.

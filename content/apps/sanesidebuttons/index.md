---
name: "SaneSideButtons"
summary: "Makes the back and forward side buttons on third-party mice navigate across macOS by sending swipe gestures."
category: "Utilities"
tags:
  - mouse
  - navigation
  - menu-bar
  - native
repository: https://github.com/thealpa/SaneSideButtons
website: https://janhuelsmann.com/sanesidebuttons
license: "GPL-2.0"
licenseUrl: https://github.com/thealpa/SaneSideButtons/blob/master/LICENSE
download: https://github.com/thealpa/SaneSideButtons/releases/latest
macos: "15"
arch: both
homebrew: "sanesidebuttons"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/thealpa/SaneSideButtons
  - https://github.com/thealpa/SaneSideButtons/blob/master/LICENSE
  - https://github.com/thealpa/SaneSideButtons/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/thealpa/SaneSideButtons/master/SaneSideButtons/Assets.xcassets/AppIcon.appiconset/256@1x.png
    credit: "Jan Hülsmann and SaneSideButtons contributors"
    license: "GPL-2.0; upstream project asset, trademarks retained"
---

Press the back or forward side button on a third-party mouse, and SaneSideButtons turns it into a two-finger swipe across macOS. Unlike apps that map M4 and M5 buttons to `Command+[` and `Command+]`, swipe gestures navigate almost any window that keeps a history.

The menu bar utility is a maintained fork of the abandoned SensibleSideButtons project. It runs natively on both Intel and Apple silicon Macs and is licensed under GPL-2.0.

- Converts side button presses into two-finger swipes for back and forward navigation.
- Offers a setting to reverse the side button direction.
- Installs from GitHub releases or via the `sanesidebuttons` Homebrew cask.

The README says it works on macOS Ventura 13.0 and above, whereas the 1.4.1 release notes state macOS Sequoia 15.0 and above. The app does not launch automatically at login, so you must add it under System Settings > General > Login Items & Extensions.

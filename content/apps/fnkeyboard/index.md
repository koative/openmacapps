---
name: "FnKeyboard"
summary: "Puts clickable F1 to F12 keys in the menu bar to trigger macOS brightness, media, and volume controls."
category: "Utilities"
tags:
  - accessibility
  - keyboard
  - menu-bar
  - function-keys
repository: "https://github.com/kotique123/FnKeyboard"
website: "https://github.com/kotique123/FnKeyboard"
license: "MIT"
licenseUrl: "https://github.com/kotique123/FnKeyboard/blob/main/LICENSE"
download: "https://github.com/kotique123/FnKeyboard/releases"
macos: "13"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/kotique123/FnKeyboard"
  - "https://github.com/kotique123/FnKeyboard/blob/main/LICENSE"
  - "https://github.com/kotique123/FnKeyboard/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/kotique123/FnKeyboard/main/Assets.xcassets/AppIcon.appiconset/icon_128%402x.png"
    credit: "FnKeyboard contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Click a keycap in the menu bar popover to fire the real Mac function action for F1 through F12, including brightness, media controls, and volume. Click outside the popover to dismiss it; the app lives in the menu bar with no Dock icon.

The app also watches which physical function keys you hold down. To do that and inject simulated presses, macOS asks for Input Monitoring permission on first launch. You can revoke that permission in System Settings at any time.

- Key simulation posts real HID and CGEvent actions with a 150 ms per-key cooldown and a 200 ms tap debounce.
- Physical key detection intercepts keyDown and keyUp events, keeps only F1 to F12 key codes, and drops everything else immediately.
- Colors follow your system light or dark appearance, and each keycap displays matching SF Symbols icons and labels.
- Pre-built Apple silicon and Intel DMGs ship on GitHub, and building from source requires Xcode Command Line Tools.

FnKeyboard requires macOS 13 or later and runs outside the App Sandbox, because event taps and HID injection cannot run inside it. That gives the process unrestricted access to files and the network, and Input Monitoring grants read access to all system-wide keyboard events. The developer says it logs no keystrokes, makes no network connections, and sends no data out. It is signed with Hardened Runtime and no entitlement exceptions.

---
name: "MenuBarHome"
summary: "Controls Xiaomi Mi Home and Home Assistant devices from a keyboard-driven panel in the menu bar."
category: "Utilities"
tags: ["smart-home", "menu-bar", "keyboard-shortcuts", "cross-platform"]
repository: "https://github.com/jryang2026-code/MenuBarHome"
website: "https://jryang2026-code.github.io/MenuBarHome/"
license: "MIT"
licenseUrl: "https://github.com/jryang2026-code/MenuBarHome/blob/main/LICENSE"
download: "https://github.com/jryang2026-code/MenuBarHome/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
homebrew: "jryang2026-code/tap/menubarhome"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/jryang2026-code/MenuBarHome"
  - "https://github.com/jryang2026-code/MenuBarHome/blob/main/LICENSE"
  - "https://github.com/jryang2026-code/MenuBarHome/releases/tag/v1.5.0"
  - "https://github.com/jryang2026-code/homebrew-tap"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jryang2026-code/MenuBarHome/releases/download/v1.5.0/MenuBarHome-1.5.0.dmg
    credit: MenuBarHome contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MenuBarHome puts the lights, plugs, air conditioners and other devices in your home behind a menu bar icon. Press Option-M, type a device name, a room or the pinyin initials of a Chinese name, and press Return to switch it. The arrow keys then set brightness, temperature, curtain position or volume.

It connects in two ways, and both can run at once. Scanning a QR code with the Mi Home app signs in to a Xiaomi account, on its China, Singapore, Germany, US or Russia servers, and loads every home, room and device. A Home Assistant server on your network brings in the devices from other ecosystems. A demo mode with virtual devices works offline before you connect anything.

- A command bar takes plain phrases such as "turn off living room light", parsed on the Mac without a cloud service.
- All Off switches off what is on in the current view, leaves plugs, vacuums and appliances alone by default, and offers Undo for a few seconds.
- Up to 12 lights from different rooms or accounts can form one local group with shared dimming.
- Alerts cover water leaks, smoke, gas, low batteries and plugs left running.

Home Assistant cameras open in a live window, and TVs and speakers get a Now Playing view with a seek bar.

The macOS app needs macOS 14 or later and ships as a Universal build. The developer is not in Apple's paid program, so the app is not notarized and needs Open Anyway in Privacy & Security on first launch. The interface is in English and Simplified Chinese. It is an independent project with no ties to Xiaomi.

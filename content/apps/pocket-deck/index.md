---
name: "Pocket Deck"
summary: "Shows your Stream Deck+ keys and dials in a floating window, for when the hardware is not plugged in."
category: "Utilities"
tags:
  - stream-deck
  - macros
  - automation
  - menu-bar
repository: https://github.com/AlexMC/pocket-deck
website: https://alexmc.github.io/stream-deck/#pocket-deck
license: "MIT"
licenseUrl: https://github.com/AlexMC/pocket-deck/blob/main/LICENSE
download: https://github.com/AlexMC/pocket-deck/releases/latest
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/AlexMC/pocket-deck
  - https://github.com/AlexMC/pocket-deck/blob/main/LICENSE
  - https://github.com/AlexMC/pocket-deck/releases/tag/v0.1.3
  - https://alexmc.github.io/stream-deck/#pocket-deck
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/AlexMC/pocket-deck/releases/download/v0.1.3/Pocket.Deck-0.1.3.dmg
    credit: Pocket Deck contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Pocket Deck is a stand-in for a Stream Deck+ that you left at home. A floating panel shows the same profiles, pages and icons, and a click on a key runs the action behind it.

It does not replace Elgato's Stream Deck app. Profiles and plugins come from there, so that app has to be installed on the Mac where the deck normally lives. The panel rests while the hardware is connected and wakes up two seconds after you unplug it.

- Plugins keep running, and common built-in actions work, among them hotkeys, text, volume, opening apps and multi actions.
- Folders, the soundboard and the timer are drawn but do nothing yet.
- The panel has four sizes, from the full deck down to a single key.
- Six skins can redraw the keys in a plainer style.

A second Mac can show the panel too, without the Stream Deck app. Both computers must be in the same Tailscale network, and they are paired with a six-digit code. Actions still run on the first Mac.

Hotkeys and typed text need Accessibility access. Plugin settings, which may include keys for online services, are read once from your Keychain after macOS asks you, and the app then keeps its own copy.

Only the Stream Deck+ layout is supported. Version 0.1.3 is an early build for Apple silicon and macOS 14 or later, signed and notarized. The project is not connected to Elgato.

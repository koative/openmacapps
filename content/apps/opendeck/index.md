---
name: OpenDeck
summary: "Assigns actions, icons and profiles to the keys of an Elgato Stream Deck, and runs many of its existing plugins."
category: Utilities
tags:
  - stream-deck
  - macros
  - automation
  - streaming
  - cross-platform
alternativeTo:
  - stream-deck
repository: https://github.com/nekename/OpenDeck
website: https://github.com/nekename/OpenDeck
license: GPL-3.0-or-later
licenseUrl: https://github.com/nekename/OpenDeck/blob/main/LICENSE.md
download: https://github.com/nekename/OpenDeck/releases/latest
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/nekename/OpenDeck
  - https://github.com/nekename/OpenDeck/blob/main/LICENSE.md
  - https://github.com/nekename/OpenDeck/releases/tag/v2.14.3
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/nekename/OpenDeck/releases/download/v2.14.3/OpenDeck_2.14.3_aarch64.dmg
    credit: OpenDeck contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

OpenDeck takes over the job of Elgato's own software for a Stream Deck you already have. You drag actions onto a picture of the device, give each key an image and a label, and pressing the key runs the action.

- Multi Actions run several steps from one key, and Toggle Actions alternate between them.
- Profiles hold separate layouts, can be sorted into folders, and can switch when a chosen app comes to the front.
- Plugins written for the Stream Deck SDK work in most cases, next to those made for the open OpenAction API.
- Plugins that exist only for Windows can run on a Mac if Wine is installed.

Elgato hardware is the only kind officially supported. Community plugins add decks from other makers. Without any device, the separate Tacto app can turn a phone into the button pad.

Elgato's Stream Deck app is closed source and has no Linux version. OpenDeck keeps profiles as files you can move between macOS, Windows and Linux. The project puts Linux first, and a few Mac issues are still open, such as high memory use while the window is hidden.

Separate disk images cover Apple silicon and Intel. Version 2.14.3 is ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it under Privacy & Security in System Settings.

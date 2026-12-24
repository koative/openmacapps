---
name: "VCMI"
summary: "An open-source engine for Heroes of Might and Magic III that runs the game natively, with mods and a map editor."
category: "Games"
tags:
  - strategy
  - turn-based
  - fantasy
  - game-engine
  - mods
  - cross-platform
repository: https://github.com/vcmi/vcmi
website: https://vcmi.eu
license: "GPL-2.0"
licenseUrl: https://github.com/vcmi/vcmi/blob/develop/license.txt
download: https://github.com/vcmi/vcmi/releases/latest
arch: both
notarized: false
homebrew: "vcmi"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/vcmi/vcmi
  - https://github.com/vcmi/vcmi/blob/develop/license.txt
  - https://github.com/vcmi/vcmi/releases
  - https://github.com/vcmi/vcmi/blob/develop/docs/players/Installation_macOS.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/vcmi/vcmi/develop/clientapp/icons/vcmiclient.256x256.png
    credit: "VCMI team"
    license: "GPL-2.0; upstream project asset, trademarks retained"
---

Play Heroes of Might and Magic III as a native Mac app instead of running the old Windows version. VCMI is an open-source rebuild of the game's engine. It runs the original maps and campaigns, improves the interface and supports larger windows.

The game itself is not included. You need the data files from your own copy of Heroes III, such as the Complete edition sold by GOG, and the launcher can import them from GOG's offline installer.

- Mods add towns, creatures and rule changes, and the launcher installs and updates them.
- A map editor comes with the app.
- Saved games usually stop loading after a major version update, so finish a campaign before you upgrade.

Separate Mac downloads are published for Apple silicon and Intel Macs, and Homebrew has a cask. The builds are not notarized. macOS blocks the first launch until you allow it in System Settings, under Privacy & Security. VCMI also runs on Windows, Linux, Android and iOS, and its code is under GPL-2.0.

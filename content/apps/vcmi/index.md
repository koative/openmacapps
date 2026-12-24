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

Run Heroes of Might and Magic III on your Mac with an open-source engine. Bring your own copy. VCMI needs the original game data files from Heroes III. Separate Mac downloads are published for Apple silicon and Intel Macs. You can also install the app with Homebrew using `brew install --cask vcmi`, or from the project tap with `brew install --cask vcmi/vcmi/vcmi`.

If you are upgrading from the 1.6 release line, saved games from 1.6 load in 1.7. Each release publishes both a player changelog and a full changelog link for reviewing changes before you update.

Beyond macOS, VCMI ships builds for Windows on x86, x64, and arm64, Linux AppImages for arm64 and x64, Flathub, and an Ubuntu PPA. Mobile releases cover Android on Google Play and F-Droid, plus iOS through TestFlight. Source archives are attached to each release under the GPL-2.0 license.

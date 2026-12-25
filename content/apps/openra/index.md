---
name: "OpenRA"
summary: "A free real-time strategy engine that rebuilds Red Alert, Tiberian Dawn and Dune 2000 with modern controls and online play."
category: "Games"
tags:
  - strategy
  - retro-games
  - game-engine
  - multiplayer
  - cross-platform
repository: https://github.com/OpenRA/OpenRA
website: https://www.openra.net
license: "GPL-3.0-or-later"
licenseUrl: https://github.com/OpenRA/OpenRA/blob/bleed/COPYING
download: https://www.openra.net/download/
macos: "10.11"
homebrew: "openra"
bundles: ['OpenRA - Dune 2000', 'OpenRA - Red Alert', 'OpenRA - Tiberian Dawn']
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/OpenRA/OpenRA
  - https://github.com/OpenRA/OpenRA/blob/bleed/COPYING
  - https://github.com/OpenRA/OpenRA/releases
  - https://www.openra.net/download/
  - https://www.openra.net/about/
assets:
  - path: ./assets/icon.png
    source: https://github.com/OpenRA/OpenRA/blob/bleed/packaging/artwork/cnc_256x256.png
    credit: "OpenRA Developers and Contributors"
    license: "GPL-3.0-or-later; Tiberian Dawn mod icon from the OpenRA packaging artwork, trademarks retained"
---

OpenRA lets you play rebuilt versions of Command & Conquer: Red Alert, Command & Conquer: Tiberian Dawn and Dune 2000 on a current Mac. Pick a mod, then start a match or find one in the multiplayer server browser.

The engine adds things the originals lacked:

- a choice of right-click or classic left-click controls
- sidebars with hotkeys and production queues
- attack-move, unit stances and fog of war
- unit veterancy and capturable tech buildings
- replays, an observer view and a map editor

The original game files are not included. On first launch a mod asks to download them or to copy them from your own copy of the game. They are used under EA's C&C modding guidelines, not the GPL, and EA does not endorse or support the project.

The Mac disk image contains a separate app for each of the three mods, and the project says it works best on macOS 10.11 or later. Choose the stable release for online play. Playtest builds preview upcoming changes and arrive more often. The code is GPL-3.0-or-later, and a mod SDK is available if you want to build your own game on the engine.

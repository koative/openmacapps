---
name: "DropExe"
summary: "Runs Windows games and installers on Apple silicon Macs through Wine, with a shelf for Steam, Epic and local games."
category: "Games"
tags:
  - games
  - wine
  - game-launcher
  - steam
alternativeTo:
  - crossover
  - boot-camp
repository: https://github.com/hollowbit-dev/dropexe
website: https://hollowbit.dev/dropexe/
license: "MIT"
licenseUrl: https://github.com/hollowbit-dev/dropexe/blob/main/LICENSE
download: https://github.com/hollowbit-dev/dropexe/releases/latest
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/hollowbit-dev/dropexe", "https://github.com/hollowbit-dev/dropexe/blob/main/LICENSE", "https://github.com/hollowbit-dev/dropexe/blob/main/README.md", "https://github.com/hollowbit-dev/dropexe/releases/tag/v1.2.1", "https://hollowbit.dev/dropexe/", "https://www.codeweavers.com/crossover"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/hollowbit-dev/dropexe/blob/main/assets/icon.png
    credit: DropExe contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DropExe runs Windows games on a Mac with Apple silicon. Drag an .exe or an installer onto its window and it runs it under Wine, finds what the installer added and files it on a shelf with the game's own icon.

The shelf also gathers the rest of your library. Find my games pulls in your Steam library with Steam's artwork, Windows games sitting in your folders and the Mac games you already have.

- Steam and Epic Games install from the Stores tab with one button; GOG Galaxy and Battle.net open their own installers.
- Make it run tries one fix at a time when a game will not start, such as Metal, Vulkan or classic graphics, Microsoft runtimes or Windows 7 mode, and keeps the first that works.
- A game can be added to Launchpad and Spotlight as a Mac app.
- Play time, a controller check and a Retina sharpness switch sit alongside each game.

Games with anti-cheat do not run, and the Ubisoft Connect and EA apps do not work yet. DirectX 12 titles need Apple's D3DMetal, which DropExe fetches only after you accept Apple's Game Porting Toolkit licence.

The engines are not in the download. On first launch DropExe fetches its Wine build, about 240 MB, and the same again if you add Steam. The 1.2.1 disk image is for Apple silicon only and needs macOS 13 or later. It is ad-hoc signed and not notarized, so the first launch needs Open from the Finder's context menu.

CrossOver runs the same kind of Wine translation with commercial support and tested game profiles. DropExe is a free launcher around community Wine builds, DXMT and DXVK, and it is only a few weeks old.

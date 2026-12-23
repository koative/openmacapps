---
name: "Hermit"
summary: "Builds Mac apps from your own Nintendo Switch and Switch 2 game dumps and keeps them in a library of 3D cases."
category: "Games"
tags:
  - "gaming"
  - "emulation"
  - "game-library"
repository: "https://github.com/azmasm/hermit"
website: "https://github.com/azmasm/hermit"
license: "MIT"
licenseUrl: "https://github.com/azmasm/hermit/blob/main/LICENSE"
download: "https://github.com/azmasm/hermit/releases/latest"
freeDownload: true
macos: "26"
arch: "apple-silicon"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/azmasm/hermit"
  - "https://github.com/azmasm/hermit/blob/main/LEGAL.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/azmasm/hermit/releases/download/v0.5.1/Hermit-macOS-arm64.zip
    credit: azmasm and Hermit contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hermit takes a dump of a Switch or Switch 2 game you own and builds it into an app that opens with a double-click. It is not an emulator. The game's own Arm code runs directly on Apple silicon, and its graphics are translated to Metal while the app is built.

Finished games appear in a library as 3D cases you can open and browse with a controller. Only certain games work, and results differ. The project keeps a page for each one with frame rates that players have reported. Some are smooth, others slow down badly on Macs with 16 GB of memory.

Be prepared for a long setup:

- Xcode with its Metal Toolchain and the .NET 10 SDK must be installed first.
- A build takes from 20 minutes to several hours and needs 20 to 250 GB of free space.
- Hermit has no games or keys. Switch 2 dumps need none, while Switch games need the `prod.keys` file from your own console.

The building is done by separate projects that Hermit downloads from GitHub, each with its own license. Your keys are handed to them, so you are trusting that code too. Cover art and shop banners are also downloaded.

Dumping games and using console keys may be against the law where you live, even for games you bought. The apps it makes contain the game and must not be shared. Hermit is a fan project without any connection to Nintendo.

It requires Apple silicon and macOS 26 or later. The app is ad-hoc signed and not notarized, so macOS asks you to approve it the first time.

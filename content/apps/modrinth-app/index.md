---
name: Modrinth App
summary: "Installs Minecraft mods, modpacks and shaders from Modrinth, keeps them updated and launches the game."
category: Games
tags:
  - minecraft
  - game-launcher
  - mods
  - cross-platform
alternativeTo:
  - curseforge
  - minecraft-launcher
repository: https://github.com/modrinth/code
website: https://modrinth.com/
license: GPL-3.0-only
licenseUrl: https://github.com/modrinth/code/blob/main/apps/app/LICENSE
download: https://modrinth.com/app
macos: "10.15"
arch: both
notarized: true
freeDownload: true
homebrew: "modrinth"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/modrinth/code
  - https://github.com/modrinth/code/blob/main/apps/app/COPYING.md
  - https://github.com/modrinth/code/releases/tag/v0.25.1
  - https://modrinth.com/app
  - https://modrinth.com/news/article/joining-spark-universe
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/modrinth/code/releases/download/v0.25.1/Modrinth.App_0.25.1_universal.dmg
    credit: Rinth, Inc.
    license: Trademark of Rinth, Inc., all rights reserved; not covered by the GPL-3.0 code license
icon: ./assets/icon.png
---

Modrinth App is where you pick a Minecraft mod or modpack from the Modrinth site, install it and press Play. Each setup is its own instance, with its own game version, mods, worlds and settings, so a modded pack stays apart from your plain game.

- Mods, resource packs, shaders and whole modpacks install from a search page inside the app.
- Installed mods can be updated or removed from the instance's own list.
- Java is downloaded for you when a game version needs it.
- An instance can be shared with friends, who then receive your changes.
- Existing instances can be imported from CurseForge, Prism Launcher, MultiMC, ATLauncher and GDLauncher.

CurseForge hosts mods for many games, while Modrinth is about Minecraft alone. A mod published only on CurseForge will not show up in the search, so check that your must-have mods are on Modrinth first. Playing still takes a Microsoft account that owns the game.

Modrinth joined Spark Universe, the company behind the Essential mod, and announced it in June 2026. The app's code stays under GPL 3.0 only; the Modrinth name and logo are reserved.

The Mac download is a universal disk image for Apple silicon and Intel, notarized, with macOS 10.15 as its minimum. Minecraft versions and mods can ask for more than that.

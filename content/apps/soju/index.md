---
name: "Soju"
summary: "Installs Steam, Battle.net, Epic, GOG and other Windows game launchers through Wine and lists your games in one library."
category: "Games"
tags:
  - gaming
  - wine
  - game-launcher
  - game-library
  - apple-silicon
alternativeTo: ["crossover"]
repository: "https://github.com/BCD1210/soju"
website: "https://didimlabs.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/BCD1210/soju/blob/main/LICENSE"
download: "https://github.com/BCD1210/soju/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/BCD1210/soju"
  - "https://github.com/BCD1210/soju/blob/main/LICENSE"
  - "https://github.com/BCD1210/soju/releases/tag/v1.14.63"
  - "https://didimlabs.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/BCD1210/soju/blob/main/docs/assets/soju-app-icon.png
    credit: Soju contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Soju sets up the official Windows clients for Battle.net, Steam, Epic Games, GOG GALAXY, EA app, Rockstar Games Launcher and Ubisoft Connect on an Apple silicon Mac. Each launcher gets its own Wine bottle, and the games you install through them appear together in one Mac library with cover art. Press Play and Soju opens the right launcher.

You sign in to each store on its own page, so purchases, downloads and updates stay with the store. Games are not included. During setup the installer asks which stores you want and downloads only what they need, including Apple's Game Porting Toolkit, and checks every file against its SHA-256 sum.

Compared with CrossOver, Soju is narrower: it targets game stores rather than Windows software in general, and its main Wine engine is built from the source code CodeWeavers publishes for CrossOver.

- Games that offer NVIDIA DLSS get upscaling through Apple's MetalFX.
- A game's sheet shows when you last played it, a frame rate display and, for Steam, the graphics mode.
- Streaming to a TV or iPad works through the Moonlight app.
- Command-C and Command-V work inside Windows programs.

Compatibility varies by game, and games with kernel-level anti-cheat do not run. The README keeps a table of tested titles. The same window also sells the developer's own Mac games, which install without Wine.

Soju needs an Apple silicon Mac with macOS 14 or later; Steam games need macOS 26, and Diablo II: Resurrected needs 26.4. The 1.14.63 build is notarized and updates itself.

---
name: "Sevoflurane"
summary: "Runs the Windows Steam client in a Wine bottle behind native Mac windows, with a Mac or Windows version chosen per game."
category: "Games"
tags:
  - gaming
  - steam
  - wine
  - emulation
alternativeTo:
  - crossover
repository: "https://github.com/kageroumado/sevoflurane"
website: "https://kagerou.glass/sevoflurane/"
license: "MIT"
licenseUrl: "https://github.com/kageroumado/sevoflurane/blob/main/LICENSE"
download: "https://github.com/kageroumado/sevoflurane/releases/latest"
macos: "26"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/kageroumado/sevoflurane"
  - "https://github.com/kageroumado/sevoflurane/blob/main/LICENSE"
  - "https://github.com/kageroumado/sevoflurane/releases/latest"
  - "https://kagerou.glass/sevoflurane/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/kageroumado/sevoflurane/releases/download/v1.12.0/Sevoflurane-1.12.0.dmg
    credit: Sevoflurane contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Pick the Windows or Mac build for each game in your Steam library while the Windows Steam client stays hidden in a Wine bottle. Native WebKit windows handle your library, store, friends, chats, and Big Picture mode, while Steam notifications arrive through macOS. Each game gets its own Dock icon, graphics settings, and renderer choice. Older games can run in resizable windows with Lanczos, MetalFX, Anime4K, or CuNNy upscaling. You can also launch standalone `.exe` files from Finder, track installers, and manage HoYoverse games such as Genshin Impact, Honkai: Star Rail, and Zenless Zone Zero.

Games that require Windows kernel anti-cheat do not run. On Intel Macs, support is limited to DirectX 9 through 11 via DXMT, DXVK, or wined3d, while DirectX 12 needs Apple silicon. You need macOS 26 or later and a Steam account, and guided setup installs Rosetta, fonts, legacy runtimes, and Game Porting Toolkit. Unlike CrossOver, which draws the Windows Steam client in Wine windows, Sevoflurane keeps that client in the background and shows Steam, each game, and its settings in Mac windows.

It ships Dormison, its own Wine fork. Features specific to Dormison, such as raw mouse input, frame-rate limits, and live filters, need that engine. If the app crashes, a running game keeps going and reopening reattaches to it. Run statistics and the daily usage count stay off until you turn them on, with a payload preview and deletion for shared data.

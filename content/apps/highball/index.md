---
name: Highball
summary: Sets up Wine-based environments for running Windows games, guided by an open per-game compatibility database.
category: Games
tags:
  - gaming
  - game-library
  - wine
  - compatibility
alternativeTo:
  - crossover
  - boot-camp
repository: https://github.com/gauthierpiarrette/highball
website: https://gethighball.com/
license: GPL-3.0
licenseUrl: https://github.com/gauthierpiarrette/highball/blob/main/LICENSE
download: https://github.com/gauthierpiarrette/highball/releases
macos: "14"
arch: apple-silicon
freeDownload: true
homebrew: "highball"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/gauthierpiarrette/highball
  - https://github.com/gauthierpiarrette/highball/blob/main/LICENSE
  - https://github.com/gauthierpiarrette/highball/releases
  - https://formulae.brew.sh/cask/highball
  - https://gethighball.com/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/gauthierpiarrette/highball/main/Resources/AppIcon.png
    credit: Gauthier Piarrette and Highball contributors
    license: GPL-3.0 repository asset; Highball name and logo retained by the project
---

Before you download a large Windows game, check Highball's open CC0 compatibility database for verified runs, renderer picks, and titles blocked by kernel anti-cheat. The app prepares a Wine environment, selects DXMT, DXVK, WineD3D, or Apple's D3DMetal per game, and maps Command to Ctrl and Option to Alt. You can turn off that key mapping per environment.

Steam and Epic (through Legendary) use the default engine, while GOG connects through gogdl and comet via browser sign-in because GOG Galaxy opens black. Rockstar and the EA app require Highball's separate Wine 11 engine, which Play offers when needed. From Settings, you can link the command-line tool for scripts and frontends like ES-DE.

Highball is beta software for Apple silicon Macs running macOS 14 or later, and prompts for Rosetta 2. First setup downloads several hundred megabytes, and Steam's initial unpack under Rosetta can take 15 to 25 minutes. Unlike CrossOver, which is a paid and supported option, Highball is free GPL-3.0 software with no paid tier.

Highball auto-updates and fetches checksum-verified engine files from its own mirror. Apple's non-commercial D3DMetal downloads separately only after you accept Apple's license. Epic checks for updates before launch with a 10-second timeout; offline launches skip checks and cloud saves.

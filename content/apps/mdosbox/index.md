---
name: "mDOSBOX"
summary: "Game library and settings editor for DOS games, built around a bundled DOSBox Staging with automatic per-game configuration."
category: "Games"
tags: ["dos", "dosbox", "retro-gaming", "game-launcher", "emulator"]
repository: "https://github.com/starbudweiser/mDOSBOX"
website: "https://starbudweiser.github.io/wshowcase/#mDOSBOX"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mDOSBOX/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mDOSBOX/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-17"
verified: "2026-12-17"
sources: ["https://github.com/starbudweiser/mDOSBOX", "https://github.com/starbudweiser/mDOSBOX/blob/main/LICENSE", "https://github.com/starbudweiser/mDOSBOX/releases/tag/v1.1.2", "https://github.com/starbudweiser/mDOSBOX/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mDOSBOX main window in dark mode, with a library of 12 classic DOS games on the left and the DOOM shareware profile showing its video, audio, processor and drive settings, with Launch, Auto Config and Edit .conf buttons.", "source": "https://github.com/starbudweiser/mDOSBOX/blob/openmacapps/docs/screenshot.png", "credit": "mDOSBOX authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mDOSBOX/blob/openmacapps/docs/screenshot.png", "credit": "mDOSBOX authors", "license": "MIT (mDOSBOX repository)"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mDOSBOX/releases/download/v1.1.2/mDOSBOX-1.1.2.zip", "credit": "mDOSBOX authors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

mDOSBOX is a native macOS window for keeping a library of DOS games and launching them with DOSBox Staging, which is bundled in the app as a separate GPL program. It is not affiliated with the DOSBox Staging team, and you can pick another DOSBox binary in the settings.

The library has quick filters for all games, favorites, recent games and MT-32 titles, plus instant search. A Config auto button reads a game's files and executables, recognizes common engines such as Doom, Build, SCUMM, Sierra SCI and DOS/4GW, and applies video, audio, CPU and memory settings from an embedded profile database. When the Roland MT-32 ROMs are missing it falls back to FluidSynth.

Each game keeps its own hardware settings. They cover adaptive CRT shaders, Sound Blaster 16, Sound Blaster Pro 2, AdLib or Gravis Ultrasound, and MT-32 or FluidSynth with a `.SF2` file. They also set the CPU core and cycles, a mounted `C:\` folder and a `D:\` CD image in `.ISO` or `.CUE` form. A separate editor shows each game's `.conf` file by section next to the live DOSBox Staging log. A gallery collects screenshots and videos you capture in play, and save games can be snapshotted to `.ZIP` files.

The release requires macOS 15 on an Apple silicon Mac and is notarized. The interface has dark and sand light themes and is in French, English, Spanish and Italian.

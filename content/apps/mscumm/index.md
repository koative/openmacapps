---
name: "mSCUMM"
summary: "ScummVM launcher for Apple silicon with a built-in engine, per-game profiles and extra shaders for classic adventure games."
category: "Games"
tags: ["scummvm", "adventure-games", "retro-gaming", "game-launcher", "shaders"]
repository: "https://github.com/starbudweiser/mSCUMM"
website: "https://starbudweiser.github.io/wshowcase/#mSCUMM"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/starbudweiser/mSCUMM/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mSCUMM/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-17"
verified: "2026-12-17"
sources: ["https://github.com/starbudweiser/mSCUMM", "https://github.com/starbudweiser/mSCUMM/blob/main/LICENSE", "https://github.com/starbudweiser/mSCUMM/releases/tag/v1.0.11", "https://github.com/starbudweiser/mSCUMM/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mSCUMM library in dark mode, with a list of six adventure games, engine filters on the left and a detail panel for Beneath a Steel Sky with a Resume button, three saves and the game's display, audio and folder settings.", "source": "https://github.com/starbudweiser/mSCUMM/blob/openmacapps/docs/screenshot.png", "credit": "mSCUMM authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mSCUMM/blob/openmacapps/docs/screenshot.png", "credit": "mSCUMM authors", "license": "GPL-3.0-or-later (mSCUMM repository); game titles and trademarks belong to their owners"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mSCUMM/releases/download/v1.0.11/mSCUMM-1.0.11.zip", "credit": "mSCUMM authors", "license": "GPL-3.0-or-later; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

mSCUMM is a native SwiftUI front end around a personal build of ScummVM 2026.4.0, with every stable engine compiled for Apple silicon and bundled in the app. It is a fork of ScummVM and is not affiliated with the ScummVM team. The source of the engine sits in the repository next to the Swift code, under the same GPL license.

You point it at a folder and the engine detects the games inside, recursively. Settings are kept globally and per game: OpenGL rendering, sharp pixels or a CRT look, 4:3 correction and the MT-32, FluidSynth and AdLib sound options. A Config auto button applies a profile from a database of 32 exact titles and 18 engine profiles, and you can resume straight from a save slot.

Two additions go beyond ScummVM's own options. A Gouache HDR and HD-2D rendering shader redraws scenes with depth and light, and an overlay shows the clickable objects in SCUMM games with a key press. For SCUMM and Sierra SCI32 games that exist only in English, a live translation into French runs offline during play with Bergamot and a Mozilla model licensed MPL-2.0. A prepared translation file in the game folder gives better results when one exists.

The release requires macOS 14 on an Apple silicon Mac and is notarized. The interface has dark and sand light themes and is in French, English, Spanish and Italian. The same repository also holds an Android version for tablets.

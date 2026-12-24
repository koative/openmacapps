---
name: "Tickeys"
summary: "Plays a short sound on each keystroke, with sound packs you can extend by editing a JSON file and adding WAV files."
category: "Utilities"
tags:
  - audio
  - keyboard
  - input
repository: "https://github.com/yingDev/Tickeys"
website: "https://yingdev.com/projects/tickeys"
license: "MIT"
licenseUrl: "https://github.com/yingDev/Tickeys/blob/master/LICENSE"
download: "https://github.com/yingDev/Tickeys/releases/latest"
notarized: true
freeDownload: true
maintenance: unmaintained
maintenanceNote: "No release since February 2016 and no commit since July 2020, as checked on 2026-11-06."
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/yingDev/Tickeys"
  - "https://github.com/yingDev/Tickeys/blob/master/LICENSE"
  - "https://github.com/yingDev/Tickeys/releases"
  - "https://github.com/yingDev/Tickeys/releases/download/0.5.0/Tickeys-0.5.0-yosemite.dmg"
  - "https://yingdev.com/projects/tickeys"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/yingDev/Tickeys/releases/download/0.5.0/Tickeys-0.5.0-yosemite.dmg"
    credit: "Tickeys contributors (YingDev)"
    license: "MIT; upstream app icon, trademarks retained"
---

Press any key and Tickeys answers with a short sound effect, built as a macOS demo for learning Rust. If you want your own typing sounds, copy an effect folder inside the app bundle's data directory, add WAV files, and update schemes.json to map key codes to file indices.

The latest release dates back to February 2016 and targets Yosemite in its filename, and the repository last saw a push in April 2023. Treat it as older software without recent release maintenance, and note that compiling it yourself requires Homebrew packages for freealut and openssl.

Each custom scheme matches its folder name, sets a display name, and lists its WAV files. The non_unique_count value auto-maps leading sounds to regular keys, while key_audio_map pins specific keys like enter, space, or backspace. Relaunch the app to load your edits.

Tickeys carries an MIT license and links to separate community versions for Linux and Windows. The repository is not archived on GitHub, though no new Mac release has shipped since that 2016 DMG. The build is notarized, so macOS opens it normally.

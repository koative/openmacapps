---
name: "Gunkata"
summary: "Installs fan-made Pistol Whip levels and a mod kit on a Meta Quest over USB, and walks an AI assistant through building new ones."
category: "Games"
tags:
  - modding
  - games
  - vr
  - cross-platform
repository: "https://github.com/GunkataMod/gunkata"
website: "https://gunkatamod.github.io/gunkata/"
license: "MIT"
licenseUrl: "https://github.com/GunkataMod/gunkata/blob/main/LICENSE"
download: "https://github.com/GunkataMod/gunkata/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-06"
verified: "2026-12-06"
sources:
  - "https://github.com/GunkataMod/gunkata"
  - "https://github.com/GunkataMod/gunkata/blob/main/LICENSE"
  - "https://github.com/GunkataMod/gunkata/releases/tag/v0.4.2"
  - "https://gunkatamod.github.io/gunkata/"
  - "https://github.com/koative/openmacapps/issues/96"
icon: "./assets/icon.png"
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/GunkataMod/gunkata/main/app/src-tauri/icons/128x128@2x.png
    credit: Gunkata contributors
    license: MIT; upstream app icon, trademarks retained
---

Gunkata is an unofficial fan project for Pistol Whip, the rhythm shooter for VR headsets. The Mac app installs custom levels on a Meta Quest connected over USB. Each level is choreographed to a song, with its own worlds, enemies and posters. The app also installs a mod kit that adds enemy sets, materials, effects and six weapons to your copy of the game. A library page lists nine curated levels and marks the ones that have a newer version.

You need to own Pistol Whip version 1.6.0.2 from the Meta Quest Store, with the headset in developer mode. The app checks for that exact copy and refuses sideloaded or repackaged ones. Neither the app nor the repository contains game files or music. A shared level carries only a fingerprint of its song, which the installer matches against your own copy of the recording. The app modifies your installed game, which may be against its terms. A restore button puts your backup back.

The repository also holds a Python level builder that an AI coding assistant such as Claude Code or Codex can drive. You give it a song file you own and a theme, and it charts the level bar by bar and sends the result to the headset. Your playtest notes then guide the next round.

Version 0.4.2 needs macOS 14 or later on Apple silicon; Intel Macs are not supported. The build is signed and notarized. The Steam path for PC headsets runs only in the Windows app. The project is young and has been tested by one player on a Quest 3.

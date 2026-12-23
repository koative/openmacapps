---
name: "Beam"
summary: "Controls the TVs and speakers on your home network from the menu bar and casts videos to them with subtitles."
category: "Media"
tags:
  - "remote-control"
  - "menu-bar"
  - "streaming"
  - "smart-home"
  - "video"
  - "subtitles"
repository: "https://github.com/eyadsibai/beam-tv"
website: "https://eyadsibai.github.io/beam-tv/"
license: "MIT"
licenseUrl: "https://github.com/eyadsibai/beam-tv/blob/main/LICENSE"
download: "https://github.com/eyadsibai/beam-tv/releases/latest"
freeDownload: true
macos: "13"
arch: "both"
notarized: false
homebrew: "eyadsibai/tap/beam"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/eyadsibai/beam-tv"
  - "https://eyadsibai.github.io/beam-tv/"
  - "https://github.com/eyadsibai/beam-tv/blob/main/docs/omarchy-and-mac.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/eyadsibai/beam-tv/releases/download/v0.12.0/Beam-macOS.zip
    credit: Eyad Sibai
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Beam turns a Mac into the remote for the TVs and speakers in your home. The menu bar panel has power, volume, a TV picker and your scenes. From there you open a full remote with a D-pad and touchpad, or a cast window that sends a film to the TV.

What works depends on the set:

- LG webOS gets the most: a pointer, typing from the Mac keyboard, app buttons, screenshots and YouTube search.
- Samsung Tizen and Android TV or Google TV have power, keys, apps and YouTube. Android TV also takes typing.
- Chromecast and DLNA televisions can receive video.
- Sonos, Denon, Marantz and Yamaha MusicCast speakers have volume and mute.

Casting reads local files, links, and Jellyfin or Plex libraries, with subtitles, seeking and a queue. A scene is a small text file with one command per line, so a single click can wake the TV, set the volume and open Plex. A sleep timer switches the TV off later.

The menu bar app is a front end for the `beam` command and does nothing without it. Homebrew installs both together, and `beam setup` in Terminal finds and pairs your devices. Everything runs over the local network.

Much of the hardware support is young. The project tests on an LG set, and Android TV has only been tried in Google's emulator. Beam is a universal app for macOS 13 or later, ad-hoc signed and not notarized, so macOS asks you to approve the first launch.

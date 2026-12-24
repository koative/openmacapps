---
name: "nowbar"
summary: "Menu bar item that replaces Apple's static Now Playing glyph with the album art of whatever is playing."
category: "Media"
tags:
  - menu-bar
  - music
  - audio
repository: "https://github.com/arian-shamaei/nowbar"
website: "https://github.com/arian-shamaei/nowbar"
license: "MIT"
licenseUrl: "https://github.com/arian-shamaei/nowbar/blob/main/LICENSE"
download: "https://github.com/arian-shamaei/nowbar/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/arian-shamaei/nowbar"
  - "https://github.com/arian-shamaei/nowbar/blob/main/LICENSE"
  - "https://github.com/arian-shamaei/nowbar/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/arian-shamaei/nowbar/main/icon/icon_1024.png"
    credit: "Arian Shamaei"
    license: "MIT; upstream app icon, trademarks retained"
---

Glance at your menu bar to see the current track's album art instead of Apple's static Now Playing icon. Left-clicking opens a Now Playing card with scrolling marquee titles, a seek bar, and playback controls. When nothing plays, the panel shows recently seen sources with artwork and play or skip buttons, saved across restarts. Safari sessions display the Safari icon when no artwork is available.

The direct download supports Music, Spotify, browsers, VLC, and other apps that publish now-playing data. On macOS 14.4 or later it also adds a live audio-reactive equalizer. There is no Dock icon or window, and right-clicking toggles Launch at Login. You can hide Apple's own Now Playing item in Control Center settings.

Install the separate `media-control` dependency with Homebrew before using the direct download, because macOS 15.4 locked down the private MediaRemote framework. The GitHub release is not notarized, so the first launch needs right-click and Open. A Mac App Store edition also exists, but its sandboxed backend covers only Music and Spotify and prompts for automation permission per player. It runs on Apple silicon Macs with macOS 13 or later.

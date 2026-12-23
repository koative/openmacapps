---
name: "Azzurro"
summary: "Controls Bluesound, NAD and PSB players from the Mac, with the queue, search, grouping and alarms."
category: "Media"
tags:
  - audio
  - music
  - remote-control
  - streaming
  - network
repository: "https://github.com/jzbz/azzurro"
website: "https://azzurro.blue/"
license: "MIT"
licenseUrl: "https://github.com/jzbz/azzurro/blob/master/LICENSE"
download: "https://github.com/jzbz/azzurro/releases/latest"
freeDownload: true
macos: "11"
arch: both
notarized: true
homebrew: jzbz/tap/azzurro
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/jzbz/azzurro"
  - "https://github.com/jzbz/azzurro/blob/master/LICENSE"
  - "https://github.com/jzbz/azzurro/releases/tag/v0.4.1"
  - "https://azzurro.blue/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jzbz/azzurro/releases/download/v0.4.1/azzurro-v0.4.1-macos-universal.zip
    credit: Azzurro contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Azzurro finds the BluOS players on your network and lets you run them from a desktop window. BluOS is the system inside Bluesound, NAD and PSB speakers and amplifiers, and those players do the streaming. The Mac only gives the orders.

- The queue shows cover art. Play a row, drag it elsewhere, remove it or save the whole list as a playlist.
- Search and browsing cover every music source the player offers, and recent searches stay after a restart.
- Volume, mute, physical inputs, presets, alarms and the player's own settings are all within reach.
- Players can be grouped one at a time or all at once.
- Radio stations missing from every directory can be typed in by hand. They are kept on the computer.
- Firmware updates can be started and followed stage by stage.

Space plays and pauses, `/` opens search, and typing a letter jumps through a long list.

Some things still need the official controller. A new music service has to be linked there, because that step happens in the maker's cloud. Stereo pairs and surround zones appear as separate players, and a saved playlist cannot be renamed. The project describes itself as young, though it is tested on real hardware, and it has no connection with Lenbrook, the company behind BluOS.

Version 0.4.1 is a universal build for Apple silicon and Intel, notarized by Apple, and needs macOS 11 or later.

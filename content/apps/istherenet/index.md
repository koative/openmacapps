---
name: "IsThereNet"
summary: "Draws a colored line along the top of the screen when the internet connection drops, slows down or returns."
category: "Utilities"
tags:
  - network
  - monitoring
  - wi-fi
repository: https://github.com/FuzzyIdeas/IsThereNet
website: https://lowtechguys.com/istherenet/
license: "GPL-3.0"
licenseUrl: https://github.com/FuzzyIdeas/IsThereNet/blob/main/LICENSE
download: https://github.com/FuzzyIdeas/IsThereNet/releases/latest
macos: "12"
arch: both
notarized: true
freeDownload: true
homebrew: istherenet
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/FuzzyIdeas/IsThereNet
  - https://github.com/FuzzyIdeas/IsThereNet/blob/main/LICENSE
  - https://github.com/FuzzyIdeas/IsThereNet/releases/tag/v1.7.3
  - https://lowtechguys.com/istherenet/
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/FuzzyIdeas/IsThereNet/releases/download/v1.7.3/IsThereNet-1.7.3.dmg
    credit: IsThereNet contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

IsThereNet tells you whether the internet is working through a thin line at the top edge of the screen. Green means the connection is back and fades after five seconds. Yellow means it is slow and fades after ten. Red stays until you are online again.

It pings Cloudflare's address 1.1.1.1 every five seconds. On networks that block ping, it tries to open a connection to port 443 of the same address instead. You can also have it request a website of your choice.

- The line ignores the mouse and does not appear in screenshots.
- A sound can play for each change, and a shell command can run with the new status and ping time.
- Colors, thickness, timing and the slow threshold are all adjustable.

There is no settings window. Everything lives in a small JSON file in your home folder, which you edit in a text editor. The app has no Dock icon and no menu bar icon either, so quitting it takes Activity Monitor or a command in Terminal.

It answers one question and leaves the rest alone. Bandwidth, traffic per app and signal strength are outside its scope. Past changes are written to the system log, where Console can show them.

Version 1.7.3 is a universal build for macOS 12 or later, signed and notarized.

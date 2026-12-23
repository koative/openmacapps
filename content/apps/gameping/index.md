---
name: "GamePing"
summary: "Turns off the Mac's AirDrop radio link while a game is open, which removes ping spikes it causes on Wi-Fi."
category: "Utilities"
tags:
  - gaming
  - network
  - wi-fi
  - menu-bar
repository: "https://github.com/ProxedService/gameping-mac"
website: "https://github.com/ProxedService/gameping-mac"
license: "MIT"
licenseUrl: "https://github.com/ProxedService/gameping-mac/blob/main/LICENSE"
download: "https://github.com/ProxedService/gameping-mac/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/ProxedService/gameping-mac"
  - "https://github.com/ProxedService/gameping-mac/blob/main/LICENSE"
  - "https://github.com/ProxedService/gameping-mac/releases/tag/v1.0.0"
  - "https://github.com/ProxedService/gameping-mac/blob/main/install-permission.sh"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ProxedService/gameping-mac/blob/main/icon/icon_1024.png
    credit: GamePing contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Add your online games to GamePing's list, and it switches off AWDL whenever one of them is running. AWDL is the wireless link behind AirDrop, Handoff and Sidecar. It makes the Mac's Wi-Fi change channel for a moment about twice a second, which can show up in a game as jumps in ping.

The menu bar icon turns green while the link is off. macOS sometimes brings it back by itself, so GamePing checks every two seconds. When you close the game, the link returns and the icon goes grey. You can also switch it by hand.

While a game runs, some things stop working:

- AirDrop and Handoff
- Sidecar
- AirPlay screen mirroring

Normal internet use continues. A ping that is high all the time has another cause, such as weak Wi-Fi or a distant server, and GamePing will not change it.

Setup needs one command in Terminal, which the app copies for you, and your administrator password. The command runs a short script from the app that adds a file to `/etc/sudoers.d`. From then on, your user account can turn AWDL off and on without a password, and nothing else. Deleting the app does not delete that file, so remove `/etc/sudoers.d/gameping-awdl` yourself if you stop using it.

Tanks Blitz is on the list from the start. The menu is in English and Russian, and it includes a link to the developer's other services. GamePing makes no network connections of its own. The universal build needs macOS 13 or later. It is ad-hoc signed and not notarized, so macOS asks for approval the first time.

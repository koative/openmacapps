---
name: "Shieldxy"
summary: "Monitors outbound connections by signed app and domain, and allows, blocks or asks about each one through a network filter."
category: "Privacy & security"
tags:
  - firewall
  - network-monitor
  - network
  - privacy
  - menu-bar
alternativeTo:
  - little-snitch
repository: https://github.com/RockxyApp/Shieldxy
website: https://rockxy.io/shieldxy
license: "AGPL-3.0"
licenseUrl: https://github.com/RockxyApp/Shieldxy/blob/main/LICENSE
download: https://github.com/RockxyApp/Shieldxy/releases/latest
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/RockxyApp/Shieldxy", "https://github.com/RockxyApp/Shieldxy/blob/main/LICENSE", "https://github.com/RockxyApp/Shieldxy/blob/main/README.md", "https://github.com/RockxyApp/Shieldxy/releases/tag/v0.1.1", "https://rockxy.io/shieldxy", "https://www.obdev.at/products/littlesnitch/index.html"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/RockxyApp/Shieldxy/blob/main/Shieldxy/Assets.xcassets/AppIcon.appiconset/icon_256x256@2x.png
    credit: Shieldxy contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Shieldxy shows which app opened each outbound connection, where it went and how much it sent, then lets you allow or block it. It runs as a macOS network filter, a system extension you approve in System Settings, with a window for rules and history and a menu bar item for the current mode.

Apps are identified by bundle ID and by the Apple developer team that signed them, so another developer cannot inherit a rule by reusing a bundle identifier.

- Four modes cover the whole system: Monitor Only, Allow All, Block All and Ask New Connection.
- Ask mode pauses an unmatched connection until you decide, and remembers the choice if you want.
- Domain rules take exact hosts or wildcards, globally or for one app, and blocks can be temporary.
- Connection history stays local and exports to CSV.
- A map places connections using optional offline GeoIP data, and local lists flag known trackers and unusual volume without blocking anything.

The filter sees connection metadata and byte counts. It never reads page contents or decrypted traffic. An HTTP or HTTPS destination can be handed to Rockxy, the same developer's proxy app, for a closer look.

Little Snitch has done this job on the Mac for years with a mature rule set and network map. Shieldxy is AGPL source you can build and audit yourself. It is also new, with its first two releases in August 2026. Version 0.1.1 is a Universal app for Apple silicon and Intel, needs macOS 14 or later, and is signed and notarized.

---
name: "appFirewall"
summary: "Lists the network connections apps make and blocks the ones you choose, per app or from lists of known trackers."
category: "Privacy & security"
tags:
  - firewall
  - network
  - privacy
  - monitoring
  - dns
alternativeTo:
  - little-snitch
repository: https://github.com/doug-leith/appFirewall
website: https://github.com/doug-leith/appFirewall
license: "BSD-3-Clause"
licenseUrl: https://github.com/doug-leith/appFirewall/blob/master/LICENSE.md
download: https://github.com/doug-leith/appFirewall/releases/latest
macos: "10.13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/doug-leith/appFirewall
  - https://github.com/doug-leith/appFirewall/blob/master/LICENSE.md
  - https://github.com/doug-leith/appFirewall/releases/tag/v2.05
  - https://github.com/doug-leith/appFirewall/blob/master/KNOWN_ISSUES.md
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/doug-leith/appFirewall/releases/download/v2.05/appFirewall.dmg
    credit: appFirewall contributors
    license: BSD-3-Clause; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

appFirewall shows which servers your apps are talking to and lets you cut connections off. You can block one address for one app, block an app completely, or allow an app only a short list of addresses.

- Lists of advertising and tracking hostnames can be switched on for every app at once.
- QUIC traffic can be blocked, which pushes browsers back to connections the firewall can close.
- DNS lookups can be encrypted with DNS over HTTPS.

The way it blocks is unusual. It watches packets from the side and closes an unwanted connection by sending reset packets to it. If the firewall stops, your network keeps working. The cost is that a few packets can get out before the connection closes, mostly when an app opens many short ones in a row. The developer aims at stopping trackers and does not promise strict security.

Little Snitch asks about each new connection and holds it until you decide. appFirewall lets traffic through unless a rule or list says otherwise.

Watching packets needs a helper that runs as root, so you are asked for an administrator password at first launch. Removing the app fully means deleting two files in the Library folder as well. If it crashes, it sends a short backtrace to the developer's server.

Updates are rare: version 2.05 from October 2025 was the first since 2020. It is universal, notarized and runs on macOS 10.13 or later.

---
name: "Pax Connect"
summary: "Routes Mac traffic through your own proxy servers, with separate rules for each app and command-line tool."
category: "Internet"
tags:
  - proxy
  - network
  - routing
  - menu-bar
  - mcp
repository: https://github.com/Moore-developers/pax-connect-app
website: https://paxproxy.org
license: "GPL-3.0"
licenseUrl: https://github.com/Moore-developers/pax-connect-app/blob/main/LICENSE
download: https://github.com/Moore-developers/pax-connect-app/releases/latest
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: moore-developers/tap/pax-connect
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/Moore-developers/pax-connect-app
  - https://github.com/Moore-developers/pax-connect-app/blob/main/LICENSE
  - https://github.com/Moore-developers/pax-connect-app/releases/tag/v2.1.2
  - https://paxproxy.org
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/Moore-developers/pax-connect-app/releases/download/v2.1.2/PaxConnect-2.1.2-arm64.dmg
    credit: Pax Connect contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Pax Connect sends the traffic of chosen apps through proxy servers that you supply. It runs the sing-box engine underneath, but you set up routes in a window instead of writing configuration files.

No servers are included. You bring a subscription or your own nodes, and the app imports Clash YAML, sing-box JSON and share links for VLESS, Hysteria2, Trojan, Shadowsocks and similar protocols.

- Any app or terminal program can be tied to its own exit once the system-wide tunnel is on.
- Two servers can be chained, so traffic enters through one and leaves through another.
- If the server behind a pinned route goes down, that traffic is refused and does not fall back to your normal connection.
- A checker compares exit addresses and looks for DNS, WebRTC and IPv6 leaks.
- Live tables show traffic and matched rules per app, process or domain.

The preset rules are made with China in mind: addresses there connect directly, and most others go through the proxy. Look at them first if you live elsewhere.

An optional section reads the local logs of Claude Code, Codex and two other coding tools to estimate what they cost, and an MCP server lets agents run route checks.

The tunnel needs a background service that runs as root, installed with your administrator password. Server credentials are kept in files that only your account can read, and not in the Keychain. Version 2.1.2 needs Apple silicon and macOS 15, and it is not notarized.

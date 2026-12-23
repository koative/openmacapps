---
name: "Rayfish"
summary: "Joins your computers, phones and servers in an encrypted private network without an account or control server."
category: "Internet"
tags:
  - vpn
  - vpn-client
  - network
  - peer-to-peer
  - encryption
  - cross-platform
repository: "https://github.com/rayfish/rayfish"
website: "https://rayfish.xyz"
license: "MPL-2.0"
licenseUrl: "https://github.com/rayfish/rayfish/blob/master/LICENSE"
download: "https://github.com/rayfish/rayfish/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/rayfish/rayfish"
  - "https://github.com/rayfish/rayfish/blob/master/LICENSE"
  - "https://github.com/rayfish/rayfish/releases/tag/v0.5.23"
  - "https://rayfish.xyz"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/rayfish/rayfish/releases/download/v0.5.23/Rayfish-0.5.23-arm64.dmg"
    credit: "Rayfish contributors"
    license: "MPL-2.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Create a network in Rayfish, send an invite code to another device, and the two can reach each other by name wherever they are. A machine called alice on the network gaming answers at `alice.gaming.ray`, so SSH, file shares or a game server work as if both were on the same Wi-Fi.

There is no account and no company server that decides who belongs. Devices find each other through a distributed hash table and connect directly when the routers between them allow it. When they do not, traffic passes through a relay, still encrypted. Each device keeps a fixed IPv6 address derived from its own key.

Networks are closed by default. An invite works once, or a new device can ask and wait for approval. Every device also applies its own firewall rules, and can offer these to the others:

- an exit node that carries their internet traffic
- SSH access without copying keys
- direct file sharing

On the Mac the network runs inside a system network extension, which you approve the first time you open the app. A bundled `ray` command controls the same connection from Terminal. The project also has a separate command-line install with a root background service; use one or the other, not both.

Rayfish is experimental, has not reached version 1.0 and has had no independent security audit, and its authors advise against relying on it for critical systems. Version 0.5.23 comes as separate notarized disk images for Apple silicon and Intel and needs macOS 13 or later. Clients also exist for Windows, Linux, Android and FreeBSD, at different stages of maturity.

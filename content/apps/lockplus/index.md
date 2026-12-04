---
name: "LockPlus"
summary: "Connects to WireGuard and OpenVPN servers from the menu bar, with a kill switch that macOS enforces."
category: "Privacy & security"
tags:
  - vpn
  - wireguard
  - openvpn
  - menu-bar
  - network
repository: "https://github.com/steiale/lockplus"
website: "https://github.com/steiale/lockplus"
license: "MIT"
licenseUrl: "https://github.com/steiale/lockplus/blob/main/LICENSE"
download: "https://github.com/steiale/lockplus-updates/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/steiale/lockplus"
  - "https://github.com/steiale/lockplus/blob/main/LICENSE"
  - "https://github.com/steiale/lockplus-updates/releases/tag/v2.0.2"
  - "https://github.com/steiale/lockplus/releases/tag/v1.2.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/steiale/lockplus/blob/main/build/darwin/icons.icns
    credit: LockPlus contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

LockPlus connects your Mac to WireGuard and OpenVPN servers you already have profiles for. You import a config, pick a profile from the menu bar, and the status header shows live transfer rates and a small graph.

Its kill switch is the main reason it exists. With it on, macOS itself drops every packet outside the tunnel, including while LockPlus reconnects after a dropped server. An "Allow local network" option lets printers and NAS boxes through.

- OpenVPN sign-in supports a password with a one-time code, or the server's challenge and response, and asks for a new code on reconnect.
- Importing an OpenVPN file produces a report on each directive: supported, not needed, ignored with a reason, or unsupported.
- Auto-connect starts the tunnel on untrusted Wi-Fi or on Ethernet through macOS on-demand rules, even when the app is closed.
- Pause lifts protection for a set time, for a hotel sign-in page, and resumes by itself.

The tunnel runs in a system extension you approve once, so there is no root helper and no password prompt to connect. The interface is in English and German.

LockPlus 1 began as a fork of WireGuide. LockPlus 2 is a rebuilt Swift app, published through a separate updates repository. It is notarized and needs macOS 26 and Apple silicon. Version 1.2.0 stays on the main repository's releases for macOS 13 to 15 on Apple silicon, and no current version runs on Intel Macs.

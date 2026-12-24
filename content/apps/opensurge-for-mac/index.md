---
name: OpenSurge for Mac
summary: "Turns a Mac into a rule-based proxy gateway for other devices on the network, with per-device routing policies."
category: Internet
tags:
  - proxy
  - network
  - menu-bar
repository: https://github.com/YTwsy/OpenSurge-for-Mac
website: https://opensurge.pages.dev
license: GPL-3.0-only
licenseUrl: https://github.com/YTwsy/OpenSurge-for-Mac/blob/master/LICENSE
download: https://github.com/YTwsy/OpenSurge-for-Mac/releases
arch: both
notarized: false
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/YTwsy/OpenSurge-for-Mac
  - https://github.com/YTwsy/OpenSurge-for-Mac/blob/master/LICENSE
  - https://github.com/YTwsy/OpenSurge-for-Mac/blob/master/README.en.md
  - https://github.com/YTwsy/OpenSurge-for-Mac/releases
  - https://opensurge.pages.dev
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/YTwsy/OpenSurge-for-Mac/master/apps/desktop/Resources/OpenSurgeAppIcon.png
    credit: OpenSurge for Mac contributors
    license: GPL-3.0-only repository asset
---

Point phones, TVs, or game consoles at your Mac to route their traffic through a rule-based proxy gateway. OpenSurge for Mac pairs mihomo with dnsmasq so each registered device can use its own egress policy. Start in side-router mode by setting the gateway and DNS on chosen devices, or take over DHCP and DNS for a whole LAN or a separate downstream network. A local web interface, desktop window, and menu bar panel handle setup and recovery alerts.

The release installers are unsigned packages for Apple silicon and Intel Macs, so Gatekeeper asks for confirmation first. Verify the SHA-256 checksums and GitHub build provenance before opening the package, and keep Gatekeeper enabled. Apple silicon builds need macOS 13 or later.

Import an existing mihomo profile or build rules in the web interface, with live per-device traffic and egress chains. Downstream IPv6 takeover is experimental. That takeover uses a patched mihomo packet listener. If the proxy engine exits, OpenSurge attempts up to three automatic restarts; repeated failures let you switch manually to gVisor. An optional Tailscale outbound connects to a tailnet or exit node without exposing your LAN.

The control service listens on `127.0.0.1`. A root helper manages networking. Turn on LAN management only on a trusted network. The gateway stays stopped after install until you start it.

---
name: "Clash Verge Rev"
summary: "A desktop client for the Mihomo (Clash Meta) proxy core with profile, rule and TUN mode management."
category: "Internet"
tags:
  - proxy
  - network
  - vpn
  - cross-platform
repository: https://github.com/clash-verge-rev/clash-verge-rev
website: https://www.clashverge.dev
license: "GPL-3.0"
licenseUrl: https://github.com/clash-verge-rev/clash-verge-rev/blob/dev/LICENSE
download: https://github.com/clash-verge-rev/clash-verge-rev/releases
macos: "11"
arch: both
freeDownload: true
homebrew: "clash-verge-rev"
bundles: ['Clash Verge']
featured: false
added: '2026-10-17'
verified: '2026-12-24'
icon: ./assets/icon.png
sources:
  - https://github.com/clash-verge-rev/clash-verge-rev
  - https://github.com/clash-verge-rev/clash-verge-rev/blob/dev/LICENSE
  - https://github.com/clash-verge-rev/clash-verge-rev/releases
  - https://formulae.brew.sh/cask/clash-verge-rev
  - https://github.com/clash-verge-rev/clash-verge-rev/blob/dev/PRIVACY.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev/dev/src-tauri/icons/icon.png
    credit: "Clash Verge Rev contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Paste a subscription link or load a profile into Clash Verge Rev, pick a proxy group and node, and your Mac's traffic follows the rules in that profile. The app is a front end for the mihomo (Clash.Meta) core, which it bundles. It supplies no proxy servers, so you need your own or a provider's.

- System proxy mode covers apps that honor the macOS proxy settings.
- TUN mode creates a virtual network interface to route the rest.
- Merge files and scripts adjust a downloaded profile.
- Visual editors change nodes and rules.
- WebDAV backup copies your setup to a server you choose.

It continues the earlier Clash Verge project and is built with Rust and Tauri.

The maintainers say the app has no accounts or telemetry, and keeps settings and logs on your Mac. Two connections are on by default. It checks for updates at startup, partly through third-party GitHub mirrors. The Home page card also asks an outside service for your public IP address and location.

Treat a WebDAV backup as sensitive. WebDAV credentials are removed before upload, but the server addresses, passwords and subscription URLs inside your profiles are not.

The releases support macOS 11 or later on Apple silicon and Intel.

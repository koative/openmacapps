---
name: "unbraid"
summary: "Sends each app or website through its own VPN exit, Tailscale or the direct connection, all at the same time."
category: "Privacy & security"
tags:
  - vpn
  - vpn-client
  - network
  - wireguard
  - privacy
  - menu-bar
repository: "https://github.com/Quiet-Crafts/unbraid-mac"
website: "https://unbraid.app/"
license: "GPL-3.0"
licenseUrl: "https://github.com/Quiet-Crafts/unbraid-mac/blob/main/LICENSE"
download: "https://github.com/Quiet-Crafts/unbraid-mac/releases/latest"
macos: "26"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Quiet-Crafts/unbraid-mac"
  - "https://github.com/Quiet-Crafts/unbraid-mac/blob/main/LICENSE"
  - "https://github.com/Quiet-Crafts/unbraid-mac/releases/latest"
  - "https://unbraid.app/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Quiet-Crafts/unbraid-mac/blob/main/Resources/Assets.xcassets/AppIcon.appiconset/icon_1024.png
    credit: unbraid contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

unbraid splits your Mac's traffic by app. You pick an app, give it an exit country or server, let it skip the VPN with Direct, or block it from the internet, and several of those exits stay connected at once. A banking app can go out directly while a video app leaves from the US and everything else uses a server in the Netherlands.

It brings no servers of its own. You sign in with NordVPN, Mullvad, Private Internet Access, IVPN, ExpressVPN or AirVPN, add a WireGuard key for Proton VPN or Surfshark, or import your own WireGuard, OpenVPN, Shadowsocks or SOCKS5 configuration. Routes can mix providers.

- Websites can get their own route or be blocked, whichever app opens them, and a site's route wins over the app's.
- Tailscale or Headscale runs alongside the VPN routes, so your tailnet stays reachable.
- A WireGuard route can be sent through another route for a two-hop path.
- Profiles switch by themselves on networks you have saved.
- Per-route statistics, widgets and Control Center controls show what each route carries.

The first launch asks you to allow unbraid's network extension in System Settings. There is no unbraid account and no paid tier, and the developer says the app collects no analytics. It requires macOS 26 or later and ships as a Universal build with a Developer ID signature and Apple's notarization. It does not update itself, so new versions come from the releases page. An Android version with the same providers lives in a separate repository.

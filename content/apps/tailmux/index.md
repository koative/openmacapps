---
name: "tailmux"
summary: "Keeps one Mac signed in to several Tailscale networks at once, with a menu bar panel to switch each on or off."
category: "Internet"
tags:
  - vpn
  - vpn-client
  - network
  - menu-bar
  - proxy
  - cross-platform
repository: "https://github.com/GrowlyX/tailmux"
website: "https://growlyx.github.io/tailmux/"
license: "BSD-3-Clause"
licenseUrl: "https://github.com/GrowlyX/tailmux/blob/main/LICENSE"
download: "https://github.com/GrowlyX/tailmux/releases/latest"
freeDownload: true
macos: "13"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/GrowlyX/tailmux"
  - "https://github.com/GrowlyX/tailmux/blob/main/LICENSE"
  - "https://github.com/GrowlyX/tailmux/releases/tag/v2.1.3"
  - "https://github.com/GrowlyX/tailmux/blob/main/docs/install.md"
  - "https://github.com/GrowlyX/tailmux/blob/main/docs/menubar.md"
  - "https://growlyx.github.io/tailmux/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/GrowlyX/tailmux/releases/download/v2.1.3/TailmuxBar_2.1.3_macos.zip"
    credit: "GrowlyX"
    license: "BSD-3-Clause; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Tailscale's own app connects to one network, or tailnet, at a time. tailmux keeps several connected side by side, so you can open an SSH session to a machine at home while a work dashboard loads in the browser. Each tailnet has its own login, and names lead to the right device even when two networks use the same IP address. Headscale servers can be mixed in.

The menu bar icon is a grid of dots with one lit for each connected tailnet. Its panel has a switch per network, a menu for choosing an exit node and small traffic charts. A larger window adds a device list, the service log and a search on Command-K that finds any device by name or address.

Traffic can reach the tailnets in two ways:

- TUN mode covers every app, and its background service runs as root.
- Proxy mode opens a SOCKS5 and HTTP proxy for the apps you point at it.

The panel is only a front end for that service. On a Mac you install both with the Homebrew formula in the README, which builds them from source, then run `tailmux setup` in Terminal to sign in and put the app in Applications. The release page also has the menu bar app as a separate zip, but it does nothing without the service.

That zip is an Apple silicon build for macOS 13 or later, ad-hoc signed and not notarized. tailmux is an independent project, not made by Tailscale, and you need an account on each network you want to join.

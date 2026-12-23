---
name: "DetectRadarBar"
summary: "Shows the country and network type of your public IP address in the menu bar and warns about IPv6 leaks."
category: "Internet"
tags:
  - menu-bar
  - network
  - proxy
  - privacy
  - monitoring
repository: "https://github.com/harrisonwang/detect-radar"
website: "https://detectradar.com/macos/"
license: "MIT"
licenseUrl: "https://github.com/harrisonwang/detect-radar/blob/main/LICENSE"
download: "https://github.com/harrisonwang/detect-radar/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: false
homebrew: "harrisonwang/tap/detectradar-bar"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/harrisonwang/detect-radar"
  - "https://github.com/harrisonwang/detect-radar/blob/main/LICENSE"
  - "https://github.com/harrisonwang/detect-radar/releases/tag/macos-v0.1.3"
  - "https://github.com/harrisonwang/detect-radar/blob/main/macos/README.md"
  - "https://detectradar.com/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/harrisonwang/detect-radar/releases/download/macos-v0.1.3/DetectRadarBar-v0.1.3-macos-universal.dmg"
    credit: "Harrison Wang"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

A flag and a three-letter code in the menu bar tell you where your traffic leaves the internet from. US RES means a home connection in the United States, DCH a data center, MOB a mobile network. When you use a VPN or proxy, one glance shows whether it is on and which exit it uses.

Click the item for the full address, the provider and city, and how your Mac is routed: direct, through a system proxy, a PAC file or a tunnel. If IPv6 traffic slips past the VPN and goes out through your own provider, a warning appears in the menu bar and in the panel. A further section tests whether the servers of Anthropic, OpenAI and Google answer over the current route and how fast. It needs no API key.

DetectRadarBar refreshes at launch, after a network or proxy change, on wake and when you open the panel. It does not poll in the background. A button opens the longer browser test on the project's site, which covers DNS and WebRTC leaks.

The address lookup is done by detectradar.com, so that server sees your IP address each time the app refreshes. The server code is in the same repository, and a Terminal command can point the app at a copy you host.

Version 0.1.3 is a universal build for macOS 13 or later, in English and Simplified Chinese. It is ad-hoc signed and not notarized. The project's instructions clear the quarantine flag with a Terminal command; allowing the app in Privacy & Security after a blocked first launch works too.

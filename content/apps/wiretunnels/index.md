---
name: "WireTunnels"
summary: "Runs several WireGuard tunnels at once from the menu bar and can set up a WireGuard server on your own machine."
category: "Privacy & security"
tags:
  - "vpn-client"
  - "vpn"
  - "wireguard"
  - "menu-bar"
  - "network"
  - "ssh"
repository: "https://github.com/FMDigitech/WireTunnels"
website: "https://fmdigitech.com/en/wiretunnels"
license: "Apache-2.0"
licenseUrl: "https://github.com/FMDigitech/WireTunnels/blob/main/LICENSE"
download: "https://github.com/FMDigitech/WireTunnels/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/FMDigitech/WireTunnels"
  - "https://fmdigitech.com/en/wiretunnels"
assets:
  - path: ./assets/icon.png
    source: https://github.com/FMDigitech/WireTunnels/releases/download/v1.2.1/WireTunnels-1.2.1.dmg
    credit: FMDigitech
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

WireTunnels connects any number of WireGuard tunnels side by side and shows the speed, last handshake and traffic of each in the menu bar. Import a `.conf` file or build a tunnel in the editor, which points out mistakes line by line. AmneziaWG tunnels work as well.

- Chains send one tunnel through another, so the exit server sees the hop's address instead of yours.
- Each tunnel can have a kill switch, its own DNS for chosen domains and ranges that bypass it.
- Split tunnel by app limits a tunnel to the apps you pick.
- On-Demand rules connect or disconnect by Wi-Fi name, and tunnels recover after sleep.
- Network Doctor explains why a connection fails, and another screen shows which ports are open on the Mac.

A server assistant installs a private WireGuard server on a Linux machine over SSH, or on this Mac with Docker Desktop. It shows the steps and the compose file first, then lets you add phones by QR code and invite other people. That server program, `wtd`, is licensed separately under the AGPL.

Setup needs an administrator, because a privileged helper runs the tunnels as root. The helper installs only the WireGuard tools bundled in the signed app. Reading the Wi-Fi name for rules requires Location access. The developers say there is no account and no analytics, and that keys never leave the Mac.

The app is universal and notarized, for macOS 14 or later, and updates itself. It is an independent project and not the official WireGuard client.

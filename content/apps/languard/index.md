---
name: "LanGuard"
summary: "Switches Wi-Fi off when a wired Ethernet link connects and back on when you unplug, without admin rights by default."
category: "Utilities"
tags:
  - menu-bar
  - network
  - native
  - automation
repository: "https://github.com/roypadina/LanGuard"
website: "https://apps.roypadina.synology.me/apps/languard/"
license: "MIT"
licenseUrl: "https://github.com/roypadina/LanGuard/blob/main/LICENSE"
download: "https://github.com/roypadina/LanGuard/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/roypadina/LanGuard"
  - "https://github.com/roypadina/LanGuard/blob/main/LICENSE"
  - "https://github.com/roypadina/LanGuard/releases"
  - "https://apps.roypadina.synology.me/apps/languard/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/roypadina/LanGuard/main/LanGuard/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Roy Padina"
    license: "MIT; upstream app icon, trademarks retained"
---

When you plug in an Ethernet cable or dock your Mac, LanGuard turns Wi-Fi off, then restores it when you unplug. It acts only on link transitions, so flipping Wi-Fi back on manually leaves it on until you disconnect. You pick which wired and Wi-Fi adapters participate, while virtual VPN and VM adapters stay ignored by default. It catches changes during sleep and offers a customizable shortcut (`⌃⌥⇧⌘L` by default) to switch to Wi-Fi before unplugging.

LanGuard is ad-hoc signed and not notarized. On first launch, macOS blocks it until you click Open Anyway in System Settings under Privacy & Security, or clear its quarantine flag. You can also build it from source.

Basic toggling uses CoreWLAN with no admin password. Optional Connection Protection installs a root helper after one admin prompt to keep sessions alive across hand-overs. It requires IPv4, DHCP, and a shared router for LAN and Wi-Fi, and does not work with full-tunnel VPNs. LanGuard requires macOS 14 or later on Apple silicon and Intel under the MIT license.

Beyond a daily GitHub update check, LanGuard sends one anonymous usage report daily by default through a Cloudflare relay to TelemetryDeck, excluding network and adapter names. You can turn it off in Settings or run `defaults write com.roy.languard usageDataEnabled -bool false`.

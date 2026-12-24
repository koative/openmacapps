---
name: "Passepartout"
summary: "An OpenVPN and WireGuard client for Apple platforms, with OpenVPN obfuscation, provider presets and Shortcuts actions."
category: "Privacy & security"
tags:
  - vpn
  - vpn-client
  - openvpn
  - wireguard
  - network
  - native
repository: https://github.com/partout-io/passepartout
website: https://partout.io/passepartout/
license: "GPL-3.0"
licenseUrl: https://github.com/partout-io/passepartout/blob/master/LICENSE
download: https://partout.io/passepartout/
arch: both
macos: "14"
notarized: true
homebrew: "passepartout"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/partout-io/passepartout
  - https://github.com/partout-io/passepartout/blob/master/LICENSE
  - https://github.com/partout-io/passepartout/releases
  - https://partout.io/passepartout/
assets:
  - path: ./assets/icon.png
    source: https://github.com/partout-io/passepartout/releases/download/v3.12.3/Passepartout.arm64.dmg
    credit: "Davide De Rosa"
    license: "GPL-3.0; app icon from the official release bundle, trademarks retained"
---

Connect your Mac to an OpenVPN or WireGuard server with your own configuration file or with a preset for one of many VPN providers. Passepartout is only the client, so you bring your own server or a VPN account.

Its OpenVPN engine includes the Tunnelblick XOR patch, which scrambles the traffic to hide that it is OpenVPN. Shortcuts actions let you switch a connection as part of an automation. The app also runs on iPhone, iPad and Apple TV.

Know what is free before you start. On-demand rules, iCloud sync, encrypted DNS, custom routing, profile export and one-time-password logins are unlocked by in-app purchases in the Mac App Store version. The developer also publishes disk images for Apple silicon and Intel on GitHub, and those are currently limited to the free features.

The app needs macOS 14 or later. It installs a network system extension and has to run from the Applications folder. The disk images are signed and notarized, and you can check their GPG signatures against the developer's public key.

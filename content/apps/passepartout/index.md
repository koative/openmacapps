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

You use Passepartout to connect your Mac to OpenVPN or WireGuard VPN servers using provider presets or your own setup. It also runs on iPhone, iPad, and Apple TV, with iCloud support and Shortcuts actions for automation.

The OpenVPN engine includes the Tunnelblick XOR patch for obfuscation. It is built on Partout and runs without background activities. You can install the Mac app from Homebrew Cask or download disk images for Apple silicon and Intel from GitHub Releases.

- On-demand rules to manage when the VPN connects.
- Custom routing across your tunnel.
- Overrides for DNS and HTTP proxy settings.
- Presets for multiple VPN providers.

Passepartout requires macOS 14 or later. The GitHub disk images are currently limited to free features only, and the README recommends verifying their GPG signatures against the author's public key. Building from source requires Xcode 26, Swift 6, Git, Zig, Go, and CMake, plus matching developer account entitlements for the main app and tunnel extension. The README advises reading the project's disclaimer and privacy policy before use, and notes that contributing requires signing a CLA. The download is signed and notarized by Apple. On-demand rules, iCloud sync, encrypted DNS and custom routing are among the features unlocked by in-app purchases.

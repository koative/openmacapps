---
name: "Flying Carpet"
summary: "Sends files between Mac, Windows, Linux, Android, and iOS over an ad hoc Wi-Fi hotspot or a shared network."
category: "Utilities"
tags:
  - file-transfer
  - file-sharing
  - offline
  - cross-platform
alternativeTo:
  - airdrop
repository: https://github.com/spieglt/FlyingCarpet
website: https://github.com/spieglt/FlyingCarpet
license: "GPL-3.0"
licenseUrl: https://github.com/spieglt/FlyingCarpet/blob/main/LICENSE.txt
download: https://github.com/spieglt/FlyingCarpet/releases
freeDownload: true
homebrew: "flying-carpet"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/spieglt/FlyingCarpet
  - https://github.com/spieglt/FlyingCarpet/blob/main/LICENSE.txt
  - https://github.com/spieglt/FlyingCarpet/releases
  - https://formulae.brew.sh/cask/flying-carpet
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/spieglt/FlyingCarpet/main/Apple/macOS/FlyingCarpet/Assets.xcassets/AppIcon.appiconset/fc256.png
    credit: "Theron Spiegl"
    license: "GPL-3.0 repository asset; trademarks retained"
---

Move files between nearby devices with no flash drive or internet connection. Unlike AirDrop, Flying Carpet works across Android, iOS, Linux, macOS, and Windows.

Shared Network mode uses an existing Wi-Fi or wired network, so a desktop on Ethernet can transfer with a phone on Wi-Fi. The receiver displays a one-time password and QR code to enter or scan. Hotspot mode creates an ad hoc Wi-Fi network and exchanges credentials over Bluetooth or a QR code.

- Encrypts every transfer with a Noise handshake (X25519, ChaCha20-Poly1305, SHA-256) and a PBKDF2-derived password key at 600,000 iterations.
- Generates fresh keys per transfer, encrypting file names, sizes, hashes, and contents after a short preamble.
- Requires version 10 on both ends; it cannot talk to version 9 or earlier.

Apple devices cannot host hotspots programmatically, so Apple-to-Apple transfers need Shared Network mode. Hotspot mode drops wireless internet except on Windows or Android hosts, and VPNs should be disabled on both devices. On long transfers, macOS may switch back to an internet Wi-Fi network. Building from Xcode requires setting your own `DEVELOPMENT_TEAM`.

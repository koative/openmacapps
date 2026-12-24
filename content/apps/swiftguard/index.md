---
name: "swiftGuard"
summary: "Monitors USB, Bluetooth, Wi-Fi, and power changes and runs a countdown to power down, alert, or shred files."
category: "Privacy & security"
tags:
  - usb
  - security
  - privacy
repository: "https://github.com/Lennolium/swiftGuard"
website: "https://github.com/Lennolium/swiftGuard"
license: "GPL-3.0"
licenseUrl: "https://github.com/Lennolium/swiftGuard/blob/main/LICENSE"
download: "https://github.com/Lennolium/swiftGuard/releases/latest"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/Lennolium/swiftGuard"
  - "https://github.com/Lennolium/swiftGuard/blob/main/LICENSE"
  - "https://github.com/Lennolium/swiftGuard/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Lennolium/swiftGuard/releases/download/v0.0.2/swiftGuard_arm64.dmg
    credit: swiftGuard contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Leave a Mac unattended in a shared space, and swiftGuard watches its connections from the menu bar, starting a countdown when unapproved changes occur.

- Monitor USB, Bluetooth, Wi-Fi, and power changes, approving only trusted devices and networks.
- Use a trusted USB or Bluetooth device or a Wi-Fi network as a dead-man switch that starts a countdown on disconnect.
- Trigger shut down or sleep through a privileged background helper.
- Optionally shred selected files and folders, or send an email alert with a webcam photo through your SMTP server.
- Defuse a countdown with the configured authentication method, if enabled; pausing protection does not cancel an active countdown.

Separate `.pkg` installers ship for Apple silicon and Intel Macs alongside GPG-signed SHA-256 checksums. The app and helper are self-signed, not Apple Developer ID signed or notarized, so macOS may ask for separate Open Anyway approvals in Privacy & Security. USB identifiers can be spoofed, and devices without serial numbers may look identical, so keep FileVault and backups enabled.

Automatic update checks are off by default, and no usage analytics or telemetry are collected. Each manual or enabled check sends one HTTPS request to GitHub's release API, exposing your IP address and a fixed User-Agent header, not your version or settings. Reading the Wi-Fi network name requires Location Services, without requesting coordinates or sending your location.

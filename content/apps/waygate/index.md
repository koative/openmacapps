---
name: "Waygate"
summary: "Shares the Mac's internet connection or VPN with other devices on the network, with a rule for each one."
category: "Internet"
tags:
  - network
  - vpn
  - routing
  - menu-bar
repository: "https://github.com/blitzederich/waygate"
website: "https://github.com/blitzederich/waygate"
license: "MIT"
licenseUrl: "https://github.com/blitzederich/waygate/blob/main/LICENSE"
download: "https://github.com/blitzederich/waygate/releases/tag/v1.0.0-beta.1"
freeDownload: true
macos: "13"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/blitzederich/waygate"
  - "https://github.com/blitzederich/waygate/blob/main/LICENSE"
  - "https://github.com/blitzederich/waygate/releases/tag/v1.0.0-beta.1"
assets:
  - path: ./assets/icon.png
    source: https://github.com/blitzederich/waygate/blob/main/docs/images/icon.png
    credit: Waygate contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Waygate lets a phone, television, console or another computer reach the internet through your Mac, including any VPN that is running on it. Nothing has to be installed on those devices. You copy an address, router and DNS server from the app into their network settings.

- Each device can follow the Mac's current route or be tied to a chosen VPN, tunnel or network port, with a fallback order.
- A kill switch cuts a device off when its VPN drops, so its traffic does not slip onto the ordinary connection.
- Linux computers can be set up over SSH. Waygate shows the planned changes first, saves the old configuration and undoes everything after 180 seconds if the connection fails.
- Closing the window leaves an icon in the menu bar with a switch for every device.

The app changes how the Mac handles traffic. It asks for an administrator password to run a temporary helper as root, and it loads rules into the built-in packet filter. Quitting puts the filter and system settings back, and the file `/etc/pf.conf` is never edited. The Mac has to stay awake and on the same network for the other devices to keep their connection.

This is a first beta, released as a prerelease. The universal build runs on macOS 13 or later, on Apple silicon and Intel. It is ad-hoc signed and not notarized, so macOS blocks the first launch, and the project's fix is a Terminal command that removes the quarantine mark. The interface is available in English, Russian, Simplified Chinese and Japanese.

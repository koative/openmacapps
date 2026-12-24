---
name: 'WiFi Lens'
summary: "A Wi-Fi analyzer that scans nearby networks, rates channel congestion and runs local network diagnostics."
category: 'Utilities'
tags:
  - network
  - diagnostics
  - troubleshooting
repository: https://github.com/ShiinaLabs/wifi-lens
website: https://wifi-lens.shiinalabs.com
license: 'Apache-2.0'
licenseUrl: https://github.com/ShiinaLabs/wifi-lens/blob/master/LICENSE
download: https://github.com/ShiinaLabs/wifi-lens/releases
macos: "14.6"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/ShiinaLabs/wifi-lens
  - https://github.com/ShiinaLabs/wifi-lens/blob/master/LICENSE
  - https://github.com/ShiinaLabs/wifi-lens/releases
  - https://wifi-lens.shiinalabs.com
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/ShiinaLabs/wifi-lens/master/WiFiLens/Sources/WiFiLens/Resources/Assets.xcassets/AppIcon.appiconset/icon-512%402x.png
    credit: 'nolze, SHIINASAMA and WiFi Lens contributors'
    license: 'Apache-2.0 repository asset; WiFi Lens name and icon retained by ShiinaLabs'
---

When a wireless connection drops or slows down, you can inspect nearby networks and trace the fault with WiFi Lens. It scans the 2.4, 5, and 6 GHz bands to map signal strength, channel congestion, security details, and region-aware channel suggestions. Network Check walks through your Mac, the local network, and the internet, testing gateways, DNS, HTTP/HTTPS, optional IPv6, and proxy settings. It lists each detected gateway. It flags the first one that fails to reply.

The open-source edition stops at live diagnostics and exports, while features such as continuous observation, menu bar status, and saved problem records belong to the paid Pro edition. So do network reliability scores, historical baselines, spectrum recording, and the Wi-Fi Calling Test. WiFi Lens requires macOS 14.6 or later on Apple Silicon or Intel, and 6 GHz scanning requires Wi-Fi 6E or Wi-Fi 7 hardware.

The open-source edition also includes roaming tests, AP Radar, Bluetooth LE scanning, and chart exports. An optional local MCP server exposes live scan data on `127.0.0.1` for compatible AI tools.

Wi-Fi scan data stays on your Mac. No account, cloud sync, or usage telemetry is required. Network Check does contact public diagnostic endpoints. It also checks your configured proxy when needed. Reading SSIDs requires Location Services permission, though the developer says WiFi Lens does not read GPS location. Review your AI client's privacy practices before connecting it to the local MCP server.

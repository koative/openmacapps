---
name: "Zapret2Mac"
summary: "Restores YouTube, Discord and other sites that a provider slows down with deep packet inspection."
category: "Internet"
tags:
  - "network"
  - "menu-bar"
  - "youtube"
  - "discord"
  - "background-service"
repository: "https://github.com/ProxedService/zapret2-mac"
website: "https://github.com/ProxedService/zapret2-mac"
license: "MIT"
licenseUrl: "https://github.com/ProxedService/zapret2-mac/blob/main/LICENSE"
download: "https://github.com/ProxedService/zapret2-mac/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/ProxedService/zapret2-mac"
  - "https://github.com/ProxedService/zapret2-mac/releases/tag/v1.0.3"
  - "https://github.com/ProxedService/zapret2-mac/blob/main/README.md"
  - "https://github.com/bol-van/zapret2"
  - "https://github.com/ProxedService/zapret2-mac/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/ProxedService/zapret2-mac/blob/main/macos/icon/icon-1024.png", "credit": "Zapret2Mac contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Some internet providers recognize connections to YouTube or Discord and slow them until they are useless. Zapret2Mac changes how those connections begin so the filter no longer recognizes them. Click Start in the menu bar, enter your Mac password once, and it keeps working after a restart.

The work is done by zapret2, a separate open-source engine included in the app. Providers filter in different ways, so there are several strategies. A built-in test tries each of them against real sites in 5 to 8 minutes and keeps the best.

- Only listed sites pass through the engine, and other traffic goes out as usual.
- Text files let you add sites or exclude addresses.
- A running VPN pauses the service, which resumes when the VPN is off.
- A watchdog removes the redirect if the engine crashes.

This is not a VPN. Your traffic is not encrypted further, your address stays visible, and the provider can still see where you connect. Rules on getting around filtering differ by country, so check yours.

Know what it changes. Start installs a background service with administrator rights, and choosing Quit only closes the icon. Use Stop to turn the service off. While running, it adds a marked block to the system's hosts file and removes it when it stops.

Only IPv4 is handled. The interface is in English and Russian, and the menu has a link to the developer's other services. The universal build needs macOS 14 or later. It is ad-hoc signed and not notarized, so the first launch needs Open Anyway.

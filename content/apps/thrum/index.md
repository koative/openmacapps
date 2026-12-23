---
name: "Thrum"
summary: "Makes the trackpad tick as you scroll, click into steps as you pinch and knock at the screen edge."
category: "Utilities"
tags:
  - "trackpad"
  - "menu-bar"
  - "fun"
  - "customization"
  - "input"
repository: "https://github.com/aonetimeusername/thrum"
website: "https://nazaroff.studio/thrum"
license: "MIT"
licenseUrl: "https://github.com/aonetimeusername/thrum/blob/main/LICENSE"
download: "https://github.com/aonetimeusername/thrum/releases/latest"
freeDownload: true
macos: "14.2"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/aonetimeusername/thrum"
  - "https://github.com/aonetimeusername/thrum/releases/tag/v1.1.4"
  - "https://nazaroff.studio/thrum"
  - "https://github.com/aonetimeusername/thrum/blob/main/README.md"
  - "https://github.com/aonetimeusername/thrum/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/aonetimeusername/thrum/blob/main/Resources/AppIcon-1024.png", "credit": "Thrum contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Scroll a page with Thrum running and you feel a fine tick every few lines, then one knock when the page ends. The app drives the small motor under a Force Touch trackpad, the one that normally fakes a click.

Other movements get their own feel. Pinching clicks into steps, a three-finger swipe lands with a thump, and the pointer knocks when it reaches the edge of the last display. Each effect has a switch and a strength, and the trackpad stays still when no finger rests on it.

- Pointer texture feels like sand or ripples under a moving finger.
- Press travel adds light steps on the way to a click.
- Beat haptics follow the kick and snare of whatever is playing.
- Game zones split the trackpad into pedals, steering and keys for a game you pick.
- An experiment plays a rough melody through the motor itself.

Most of the list is off until you turn it on. Two permissions are optional. Accessibility lets Thrum find the end of a page and press game keys, and System Audio Recording feeds the beat effect, with sound analysed in memory only.

Thrum has been tested on a single model, a 14-inch MacBook Pro with an M3 Pro, and reads the trackpad through a private macOS framework. Nobody knows what hours of constant motor use do, which is why the texture effect slows down after ten minutes. It needs macOS 14.2 or later, and the universal build is signed and notarized. GitHub is checked for updates once a day.

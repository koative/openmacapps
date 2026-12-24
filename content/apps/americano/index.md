---
name: "Americano"
summary: "A menu bar switch that keeps your Mac awake for a chosen time, with battery and power-source safeguards."
category: "Utilities"
tags: ["keep-awake", "sleep", "power", "battery", "menu-bar"]
alternativeTo: ["amphetamine"]
repository: "https://github.com/LZhenHong/Americano"
website: "https://github.com/LZhenHong/Americano"
license: "MIT"
licenseUrl: "https://github.com/LZhenHong/Americano/blob/main/LICENSE"
download: "https://github.com/LZhenHong/Americano/releases"
macos: "26"
notarized: true
freeDownload: true
featured: false
added: "2026-10-17"
verified: "2026-12-24"
sources: ["https://github.com/LZhenHong/Americano", "https://github.com/LZhenHong/Americano/blob/main/LICENSE", "https://github.com/LZhenHong/Americano/releases/tag/v1.1.1", "https://apps.apple.com/us/app/americano-stay-awake/id6803007478"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/80/17/a0/8017a075-b129-8022-b36f-655bd742981e/Americano-0-0-85-220-0-6-0-2x.png/512x512bb.png", "credit": "LZhenHong (Eden), Americano developer", "license": "Official App Store icon; trademarks retained by the developer, not covered by the MIT code license"}]
screenshots: []
---

Left-click the menu bar cup icon to open its menu, or right-click to toggle sleep prevention right away. You can pick preset intervals, add, remove, and sort custom durations, and set a default for one-click activation.

Open settings from the menu bar with Command-comma to control display sleep, the screen saver, launch at login, and immediate activation on launch. Americano can also stop automatically when your battery drops below a chosen threshold, when Low Power Mode turns on, or based on charger connection status. Optional macOS notifications alert you when sleep prevention starts or stops, and a welcome window walks through menu bar interaction on first launch.

Scripts can use URL schemes to activate (with optional hours, minutes, and seconds), deactivate, or toggle sleep prevention, though Americano must be launched first. If you hide the icon in Bartender, Ice, or a similar menu bar manager, the displayed status may be inaccurate. Unlike Amphetamine, Americano is open source under the MIT license.

The app requires macOS 26.0 or later. GitHub and Homebrew builds are Developer ID signed and notarized, so they open without a Gatekeeper workaround. Those builds use Sparkle to check for updates automatically, while the Mac App Store version updates through the App Store.

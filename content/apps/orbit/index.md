---
name: "Orbit"
summary: "Radial app switcher that opens at the cursor, with drop zones for quitting apps and sharing or trashing files."
category: "Utilities"
tags:
  - app-switcher
  - launcher
  - gestures
  - files
repository: "https://github.com/yuzeguitarist/Orbit"
website: "https://github.com/yuzeguitarist/Orbit"
license: "PolyForm-Strict-1.0.0"
sourceAvailability: "source-available"
licenseNotes: "PolyForm Strict 1.0.0 with additional terms, in place since December 2026. You may read the code, and build and run Orbit for noncommercial purposes, including with your own changes. You may not share the app or a changed version, use it commercially, or use it to train AI models."
licenseUrl: "https://github.com/yuzeguitarist/Orbit/blob/main/LICENSE"
download: "https://github.com/yuzeguitarist/Orbit/releases/latest"
macos: "14.6"
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/yuzeguitarist/Orbit"
  - "https://github.com/yuzeguitarist/Orbit/blob/main/LICENSE"
  - "https://github.com/yuzeguitarist/Orbit/blob/main/NOTICE"
  - "https://github.com/yuzeguitarist/Orbit/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/yuzeguitarist/Orbit/main/Orbit/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Yuze Pan"
    license: "PolyForm-Noncommercial-1.0.0; upstream app icon, trademarks retained"
---

Hold Option to fan your running apps out in a ring around the cursor, then pick one with a click, Tab, arrow keys, numbers, or initials. Dragging an app into the center vortex requests a normal quit, and dragging files in lets you AirDrop them or hold longer to trash them. Trackpad haptics mark card navigation and center drags, and Metal shaders draw the vortex, keeping it still with a fade when Reduce Motion is on.

Orbit uses the PolyForm Strict License 1.0.0 with additional terms, not an open-source license. You may inspect, build, and modify it for noncommercial use on your own devices, but redistribution, commercial use, and AI model training are forbidden.

A Shift tap switches to a clipboard ring powered by Deck, which must be running with bridge protocol 2 for pasting. Orbit requires macOS 14.6 or later and Accessibility permission for global hotkeys, while AirDrop needs compatible devices with Wi-Fi and Bluetooth. Orbit is Developer ID signed and notarized. Updating from 1.6 or earlier requires removing the old Accessibility entry and re-adding it.

Apps, files, and clipboard items stay on your Mac. The only automatic network request checks for updates roughly daily, or hourly after a failure, via Deckclip proxy hosts and GitHub. You can disable update checks in Settings. Built-in updates only install builds signed by the same developer.

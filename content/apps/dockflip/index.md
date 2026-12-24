---
name: "DockFlip"
summary: "Windows-style window lists in the Dock, a Flip 3D Cmd+Tab and window snapping, with no screen recording needed."
category: "Utilities"
tags:
  - window-management
  - window-manager
  - keyboard-shortcuts
  - customization
repository: "https://github.com/geezery/DockFlip"
website: "https://geezery.github.io/DockFlip/"
license: "GPL-3.0"
licenseUrl: "https://github.com/geezery/DockFlip/blob/main/LICENSE"
download: "https://github.com/geezery/DockFlip/releases"
macos: "26"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/geezery/DockFlip"
  - "https://github.com/geezery/DockFlip/blob/main/LICENSE"
  - "https://github.com/geezery/DockFlip/releases"
  - "https://geezery.github.io/DockFlip/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/geezery/DockFlip/main/Resources/AppIcon.icns"
    credit: "DockFlip contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Press Command+Tab to flip through individual windows instead of whole apps, using a 3D stack or a grid view. Hold Command and type to filter by title or app name. Hover a Dock icon to see its windows alongside tabs from browsers, Finder, and Terminal, leaving the real macOS Dock in place.

DockFlip requires macOS 26 or later on Apple silicon or Intel. The app is not notarized. That means macOS blocks the first launch and every update until you click Open Anyway under System Settings, Privacy & Security. It needs Accessibility permission to work, and macOS's built-in Command+Tab turns off while DockFlip runs, returning when you quit.

Window snapping works by dragging to screen edges or the top snap layouts bar, or by pressing Control+Option with arrow keys for halves, quarters, and maximizing. Snap Assist shows your other windows in the remaining space so you can pick one to fill it. Reconnecting an external display returns windows to their previous spots, and clicking an active app's Dock icon minimizes its window.

The developer says DockFlip contains no networking code, analytics, crash reporter, or update check, and relies on Apple frameworks only. Window thumbnails are opt-in and require Screen Recording; they stay in memory only while open and skip password managers, System Settings, and active password fields. Switching between a source build and the release requires granting Accessibility again because they use different signing identities.

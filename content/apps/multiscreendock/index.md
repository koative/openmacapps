---
name: "MultiScreenDock"
summary: "Shows a live copy of the macOS Dock on every connected display, including monitors stacked above the main one."
category: "Utilities"
tags:
  - dock
  - multi-monitor
  - displays
  - menu-bar
repository: https://github.com/fgomsan/MultiScreenDock
website: https://multiscreendock.fgomsan.here.now/
license: "MIT"
licenseUrl: https://github.com/fgomsan/MultiScreenDock/blob/main/LICENSE
download: https://github.com/fgomsan/MultiScreenDock/releases/latest
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "fgomsan/tap/multiscreendock"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/fgomsan/MultiScreenDock", "https://github.com/fgomsan/MultiScreenDock/blob/main/LICENSE", "https://github.com/fgomsan/MultiScreenDock/blob/main/README.md", "https://github.com/fgomsan/MultiScreenDock/releases/tag/v1.7.0", "https://multiscreendock.fgomsan.here.now/", "https://github.com/fgomsan/homebrew-tap/blob/main/Casks/multiscreendock.rb"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/fgomsan/MultiScreenDock/blob/main/docs/icon.png
    credit: MultiScreenDock contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MultiScreenDock draws a second Dock on each extra monitor. The macOS Dock lives on one display at a time and cannot reach a monitor stacked above another, so this app keeps a live copy of it everywhere else.

The bar holds the same items as your Dock: Finder, pinned apps, running apps with an indicator dot, pinned files and folders, and spacers. A click launches or brings an app forward, and a pinned folder opens as a fan, grid or list stack. Files can be dropped on the Trash, on Downloads or onto an app.

- Each display can put its bar at the bottom, left or right edge, or follow one global setting.
- Smart auto-hide keeps a bar visible until a window covers that edge, per monitor.
- The bar never takes focus, so hovering it leaves the current app active.
- Windows are kept clear of the bar's space through the Accessibility permission.

With a single display nothing appears, because the primary screen is skipped by default. Settings live in the right-click menu of the bar and in a menu bar icon, and the interface comes in eight languages, among them English, Spanish, Japanese and Simplified Chinese.

Release 1.7.0 is a Universal app for Apple silicon and Intel, needs macOS 13 or later, and is signed and notarized.

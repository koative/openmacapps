---
name: "DockFixer"
summary: "Moves windows out from under the Dock and puts them back in place when you reconnect a monitor."
category: "Utilities"
tags:
  - dock
  - window-management
  - multi-monitor
  - displays
  - menu-bar
repository: https://github.com/ReppDen/dockfixer
website: https://reppden.github.io/dockfixer/
license: "MIT"
licenseUrl: https://github.com/ReppDen/dockfixer/blob/main/LICENSE
download: https://github.com/ReppDen/dockfixer/releases/latest
macos: "15"
arch: both
notarized: false
freeDownload: true
homebrew: reppden/tap/dockfixer
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/ReppDen/dockfixer
  - https://github.com/ReppDen/dockfixer/blob/main/LICENSE
  - https://github.com/ReppDen/dockfixer/releases/tag/v1.0.4
  - https://reppden.github.io/dockfixer/
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/ReppDen/dockfixer/releases/download/v1.0.4/DockFixer-1.0.4.zip
    credit: DockFixer contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DockFixer deals with a small annoyance: windows that end up partly behind the Dock. When one opens there, or lands there after you change screens, the app moves it into the free area.

It also reacts when the Dock grows or shrinks. A window that touched the edge of the Dock follows it, so there is neither an overlap nor a gap. This works with the Dock on the left, at the bottom or on the right.

- If the Dock moves to another display, windows on the old one stretch or slide into the space it left.
- Positions are remembered for each display. Plug a monitor back in, and its windows return to their old places and sizes.
- Full-screen and minimized windows are left alone.

Some windows cannot be moved by any outside app, such as fixed-size dialogs and a few Java or Qt programs. Windows on other Spaces are handled only once you switch to them.

DockFixer needs Accessibility access to move windows. It sends anonymous usage statistics by default, with a random ID, the version and the number of windows moved per day. The totals are public, and a click on the Statistics line in the settings turns the sending off.

Version 1.0.4 is a universal build, and the project asks for macOS 15 or later. It is self-signed and not notarized, so macOS blocks the first launch until you allow it under Privacy & Security in System Settings.

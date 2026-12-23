---
name: "Encaje"
summary: "Moves windows into zones you draw on a grid, each with a keyboard shortcut you choose."
category: "Utilities"
tags:
  - window-manager
  - window-management
  - keyboard-shortcuts
  - workspaces
alternativeTo:
  - magnet
repository: "https://github.com/StevenACZ/Encaje"
website: "https://encaje.stevenacz.com/"
license: "MIT"
licenseUrl: "https://github.com/StevenACZ/Encaje/blob/main/LICENSE"
download: "https://github.com/StevenACZ/Encaje/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
homebrew: "stevenacz/tap/encaje"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/StevenACZ/Encaje"
  - "https://github.com/StevenACZ/Encaje/blob/main/LICENSE"
  - "https://github.com/StevenACZ/Encaje/releases/tag/v1.3.1"
  - "https://github.com/StevenACZ/Encaje/blob/main/docs/guide.md"
  - "https://encaje.stevenacz.com/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/StevenACZ/Encaje/releases/download/v1.3.1/Encaje-1.3.1.zip"
    credit: "Encaje contributors"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Drag across a grid to mark an area of the screen, give it a shortcut, and that shortcut sends the front window there. Encaje starts with nine zones: the corners, the left and right sides, the top and bottom, and the whole screen.

The default shortcuts need attention. They are Shift with the letters around S on the keyboard, so Shift-Q moves a window to the upper left instead of typing a capital Q. That applies everywhere until you change the keys, pause the app or exclude the programs you write in. Any mix of Command, Option, Control and Shift works, and choosing one with Command or Control avoids the clash.

Other things it does:

- Repeating a shortcut sends the window on to the next display.
- A workspace saves where your windows are and puts the open ones back later.
- Exact cells can be typed in when dragging is too coarse.
- Windows glide into place, or jump if you turn the animation off.

Magnet snaps windows to fixed halves, thirds and quarters, mostly by dragging them to a screen edge. Encaje has no edge snapping. It works from the keyboard, and in return the zones can be any rectangle on the grid.

The app needs the Accessibility permission and no other. It has no analytics or account, and its only connection is an update check on GitHub every 30 minutes, which you can switch off.

Version 1.3.1 is notarized and runs on Apple silicon with macOS 14 or later. The interface is in English and Spanish.

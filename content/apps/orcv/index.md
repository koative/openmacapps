---
name: "orcv"
summary: "Virtual displays on a zoomable canvas, with saved views and shortcuts to jump or teleport windows between them."
category: "Productivity"
tags:
  - display
  - window-management
  - desktop
repository: "https://github.com/jasonjmcghee/orcv"
website: "https://github.com/jasonjmcghee/orcv"
license: "MIT"
licenseUrl: "https://github.com/jasonjmcghee/orcv/blob/main/LICENSE"
download: "https://github.com/jasonjmcghee/orcv/releases/latest"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/jasonjmcghee/orcv"
  - "https://github.com/jasonjmcghee/orcv/blob/main/LICENSE"
  - "https://github.com/jasonjmcghee/orcv/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/jasonjmcghee/orcv/main/orcv/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "orcv contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Press `cmd+n` to spin up a virtual display that macOS treats as a real monitor, then arrange several on a zoomable canvas inside a picture-in-picture overlay.

- Hover over a tile and press `cmd+cmd` to teleport your pointer or a dragged window into or out of that desktop.
- Press `shift+shift` while hovering to expand a desktop to fullscreen temporarily, then press `cmd+cmd` to exit.
- Save the overlay position, size, pan, and zoom with `cmd+0-9`, then recall those savepoints with `0-9`.
- Jump between desktops using `option+0-9`, `tab`, or `shift+tab`, and move through jump history with `cmd+[` and `cmd+]`.
- Resize or stretch the canvas, auto-arrange tiles, undo or redo moves, and rebind any shortcut from the Shortcuts menu.

On first launch, orcv requests Screen Recording and Accessibility permissions to watch virtual displays and move your pointer. Opening and closing many desktops causes a hitch of about half a second, and the first window teleport can lag. The overlay has no title bar, so drag empty canvas space or use the `space` move shortcut, which toggles by default in 0.1.2. You can also build the app from source with Xcode or `./build.sh`.

The developer says nothing leaves your computer. Releases are built with GitHub Actions and signed under the developer's name.

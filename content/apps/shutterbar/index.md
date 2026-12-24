---
name: "Shutterbar"
summary: "ShareX-style screenshot tool for the menu bar: copy a region to the clipboard, run saved tasks, capture scrolling pages."
category: "Utilities"
tags:
  - screenshot-tool
  - annotation
  - menu-bar
  - native
alternativeTo:
  - cleanshot
  - sharex
repository: "https://github.com/mucahitimre/Shutterbar"
website: "https://github.com/mucahitimre/Shutterbar"
license: "MIT"
licenseUrl: "https://github.com/mucahitimre/Shutterbar/blob/main/LICENSE"
download: "https://github.com/mucahitimre/Shutterbar/releases/latest"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/mucahitimre/Shutterbar"
  - "https://github.com/mucahitimre/Shutterbar/blob/main/LICENSE"
  - "https://github.com/mucahitimre/Shutterbar/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/mucahitimre/Shutterbar/HEAD/Sources/Shutterbar/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Mücahit İmre"
    license: "MIT; upstream app icon, trademarks retained"
---

Press ⌘⇧X to freeze every display so menus, tooltips, and hover states stay put while you select a region or click a window. Hit ⌘C to put the image straight on the clipboard with no file or dialog, or press Enter to run your saved after-capture pipeline.

- Repeat your last drawn region across relaunches, previewed in the overlay, or press ⌥⇧5 to grab it again without opening the overlay.
- Chain after-capture tasks in order, from the annotation editor to saving, copying, revealing in Finder, and showing a notification, with each failure isolated.
- Stitch long pages into one image with scrolling capture, keeping sticky headers and footers once while cropping out a fixed sidebar.
- Edit captures with arrows, rectangles, text, pixelation, and numbered badges, then undo, redo, copy, or share from the toolbar.
- Use a five or ten second self-timer, magnifier, arrow-key nudging, and a floating thumbnail for dragging or annotation.

Shutterbar brings ShareX-style clipboard copying and capture tasks to macOS and requires macOS 14.0 or later. Releases from 0.3.2 onward are signed and notarized, though you must relaunch after granting Screen Recording permission. If you used it under its former name, MacShot, macOS requires granting permissions again after updating to 0.4.0. Selections cannot span multiple displays, drawn annotations cannot be moved individually, and automatic scrolling requires Accessibility permission in the GitHub build only. The developer says no account or cloud is used and nothing leaves your Mac.

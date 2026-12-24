---
name: "Screenshoss"
summary: "Screenshot shelf that keeps new macOS screenshots off your Desktop and shows them one hover away from the screen edge."
category: "Utilities"
tags:
  - screenshots
  - screenshot-tool
  - productivity
repository: "https://github.com/m0ztop/Screenshoss"
website: "https://screenshoss.com/"
license: "MIT"
licenseUrl: "https://github.com/m0ztop/Screenshoss/blob/main/LICENSE"
download: "https://github.com/m0ztop/Screenshoss/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/m0ztop/Screenshoss"
  - "https://github.com/m0ztop/Screenshoss/blob/main/LICENSE"
  - "https://github.com/m0ztop/Screenshoss/releases/latest"
  - "https://screenshoss.com/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/m0ztop/Screenshoss/main/Assets/macapp.png"
    credit: "Mert Oztopkara"
    license: "MIT; upstream app icon, trademarks retained"
---

Take a screenshot on your Mac and Screenshoss moves it off your Desktop into a compact shelf at the screen edge. Hover over the notch or edge to view recent captures, including shots made with iScreen Shoter. You can place the shelf on the top, left, or right edge from the status bar menu.

The app moves captures off your Desktop rather than copying them, keeping files in ~/Library/Application Support/Screenshoss/Screenshots. Existing iScreen Shoter shots on your Desktop move there on first launch. Dragging a capture into a custom folder removes it from Recent and places it in a matching subfolder.

You can favorite, rename, copy, delete, reveal in Finder, or double-click to open shots in Preview. Arrow keys move item by item or row by row, Shift extends selections with arrows or clicks, and Command-click adds or removes items. Press Space for Quick Look in front of the shelf, and Space or Escape to close it. Drag one selected item to move the whole selection into another app.

Screenshoss needs macOS 13 or later on Apple silicon or Intel. Releases are signed with a Developer ID and notarized by Apple. In Applications, it can start at login. There is no account, cloud sync, or analytics. Only the Sparkle updater goes online, reading a signed feed from GitHub Releases.

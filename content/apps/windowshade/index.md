---
name: "WindowShade"
summary: "Rolls a window up into its title bar when you double-click it, and shows its contents when you rest the pointer on the bar."
category: "Productivity"
tags:
  - window-management
  - window-manager
  - gestures
  - menu-bar
  - notch
repository: "https://github.com/surfine/WindowShade"
website: "https://windowshade.aaronlau.me/"
license: "MIT"
licenseUrl: "https://github.com/surfine/WindowShade/blob/main/LICENSE"
download: "https://github.com/surfine/WindowShade/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
homebrew: "surfine/tap/windowshade"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/surfine/WindowShade"
  - "https://github.com/surfine/WindowShade/blob/main/LICENSE"
  - "https://github.com/surfine/WindowShade/releases/tag/v1.0.23"
  - "https://windowshade.aaronlau.me/en/"
  - "https://github.com/surfine/homebrew-tap/blob/main/Casks/windowshade.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/surfine/WindowShade/releases/download/v1.0.23/WindowShade-v1.0.23.zip
    credit: WindowShade contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

WindowShade brings back the classic Mac habit of rolling a window up. Double-click a title bar, or press Control-Command-C, and the window shrinks to a thin bar where it stood. Double-click the bar and it opens again. Rest the pointer on a bar and a card drops down with the window's live contents, which needs the optional Screen Recording permission.

Title-bar gestures move windows too. A two-finger swipe up on a title bar rolls it up, a swipe down fills the space between the menu bar and the Dock, and sideways swipes step through halves, thirds and the next display. Flicking a dragged window does the same.

- Control-Command-G carries a window to every desktop, with its bar pinned in a corner of the others.
- Resting on an app's Dock icon lists all its windows with pictures.
- A Home grid of apps, tiling layouts, Picture in Picture and Option-Tab window switching.
- An optional notch panel with a file shelf and accessory battery notices.
- On Apple silicon MacBooks with a lid sensor, the desktop dims and blurs as the lid closes.

The app needs Accessibility access. It switches the Dock's minimize effect to Scale while it runs and restores the old value when you quit. The interface is in English and Chinese.

WindowShade needs macOS 15 or later. The main build is for Apple silicon, and a separate Intel build is marked experimental. Both are signed and notarized.

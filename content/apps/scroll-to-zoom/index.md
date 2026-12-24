---
name: "Scroll to Zoom"
summary: "Mac utility that turns mouse-wheel scrolling, modifier keys or a Magic Mouse double tap into pinch-to-zoom gestures."
category: "Utilities"
tags:
  - mouse
  - trackpad
  - gestures
  - accessibility
repository: "https://github.com/alphaArgon/ScrollToZoom"
website: "https://github.com/alphaArgon/ScrollToZoom"
license: "MIT"
licenseUrl: "https://github.com/alphaArgon/ScrollToZoom/blob/main/LICENSE"
download: "https://github.com/alphaArgon/ScrollToZoom/releases/latest"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/alphaArgon/ScrollToZoom"
  - "https://github.com/alphaArgon/ScrollToZoom/blob/main/LICENSE"
  - "https://github.com/alphaArgon/ScrollToZoom/releases/latest"
assets:
  - path: ./assets/icon.png
    source: https://github.com/alphaArgon/ScrollToZoom/releases/download/v2.0/ScrollToZoom.zip
    credit: Scroll to Zoom contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hold a modifier key or side mouse button while scrolling to trigger simulated pinch-to-zoom gestures across Mac apps. On a Magic Mouse, you can instead double-tap and slide up or down on the surface, an optional mode merged in from Magic Zoom. Zoom direction always follows finger movement even if you reverse scroll direction with tools like Mos or LinearMouse.

Settings let you tune zoom speed, pick which apps use it, and handle quirks per app. You can strip modifier keys for apps like Firefox that refuse to zoom with one held, or convert physical wheel steps into Command-Plus and Command-Minus commands. A Chromium delay fix turns on automatically for Chrome, Edge, and Opera, with a manual toggle for other Chromium apps. Sketch ignores small zoom events by design.

Scroll to Zoom runs on Intel and Apple silicon Macs starting at macOS 10.13 High Sierra with a scrolling pointing device. Because it relies on protected technologies, it cannot run sandboxed and is unavailable on the Mac App Store. On macOS Sequoia or later, you must clear the quarantine attribute with xattr in Terminal, open the app from its right-click menu, and grant the permissions it requests.

The source code uses the MIT license; the app icon and status bar image use a Zapfino glyph, and other assets remain copyrighted by the maintainer. Holding Option when opening Settings reveals a diagnostic log panel that records only while open.

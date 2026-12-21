---
name: TripleClick
summary: "Turns a three-finger trackpad click into a middle click, with an optional middle-button drag."
category: Utilities
tags:
  - trackpad
  - middle-click
  - menu-bar
repository: https://github.com/wilu222/tripleclick
website: https://github.com/wilu222/tripleclick
license: MIT
licenseUrl: https://github.com/wilu222/tripleclick/blob/main/LICENSE
download: https://github.com/wilu222/tripleclick/releases/latest
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-21"
verified: "2026-12-21"
sources:
  - https://github.com/wilu222/tripleclick
  - https://github.com/wilu222/tripleclick/blob/main/LICENSE
  - https://github.com/wilu222/tripleclick/blob/main/README.md
  - https://github.com/wilu222/tripleclick/releases/tag/v0.1.1
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/wilu222/tripleclick/blob/main/media/icon.png
    credit: TripleClick contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Click the trackpad with three fingers and TripleClick sends a middle click instead. In a browser, that opens a link in a new tab or closes the tab under the pointer. Any app that reacts to a mouse wheel click gets the same event.

Middle-drag starts the same way. Click with three fingers, keep holding, lift two and drag with one. Apps that pan or orbit with the middle button, such as SketchUp or Unity, then follow the drag. Because the gesture begins with a click, plain three-finger swipes still reach Mission Control, App Exposé and the desktop switcher.

The menu bar icon opens a short menu.

- Enabled turns the middle click on and off.
- Drag Enabled does the same for middle-drag.
- Launch at Login starts the app when you sign in.
- Quit closes it.

TripleClick counts fingers through Apple's private MultitouchSupport framework, so a future macOS update could break it. It reacts to a physical click only, not a tap, and the three-finger count is fixed. Compared with MiddleClick and MiddleDrag, it has fewer settings and keeps every three-finger swipe for macOS.

The app needs the Accessibility permission and macOS 13 or later. Releases are a zip with an Apple silicon build, signed with a self-signed certificate and not notarized, so macOS blocks the first launch until you allow it in Privacy & Security. The README also has an install script and build-from-source steps.

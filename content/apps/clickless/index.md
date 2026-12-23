---
name: "Clickless"
summary: "Moves the pointer, clicks and scrolls from the keyboard with a lettered grid over the screen."
category: "Utilities"
tags:
  - mouse
  - keyboard
  - accessibility
  - vim
  - productivity
repository: "https://github.com/smresponsibilities/clickless"
website: "https://shivammahajan.com/clickless/"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/smresponsibilities/clickless/blob/main/LICENSE-MIT"
download: "https://github.com/smresponsibilities/clickless/releases/latest"
freeDownload: true
macos: "11"
arch: both
notarized: false
homebrew: smresponsibilities/tap/clickless
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/smresponsibilities/clickless"
  - "https://github.com/smresponsibilities/clickless/blob/main/LICENSE-MIT"
  - "https://github.com/smresponsibilities/clickless/releases/tag/v0.1.3"
  - "https://github.com/smresponsibilities/clickless/blob/main/LICENSE-APACHE"
  - "https://shivammahajan.com/clickless/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/smresponsibilities/clickless/blob/main/assets/icons/generated/app-1024.png
    credit: Clickless contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Clickless lets you reach any point on the screen without touching the mouse. Hold Caps Lock and a grid of lettered cells covers the display. Type the letters of the cell you want, refine the position and press Space to click there.

- H, J, K and L move the pointer left, down, up and right, as in Vim, and it speeds up while you hold the key.
- F is a left click and D a right click. W and S scroll.
- U and O change the speed.
- Esc closes the grid or cancels an action.
- All keys, the speed and the density of the grid can be changed in a Settings app or in a text file.

The grid works with positions and knows nothing about buttons or links. You aim at a spot, and the app clicks whatever is there. That makes it work in every program, including those that expose no labels, at the cost of an extra key or two for small targets.

A practice grid runs in the browser on the project's website, which is a good way to find out whether the method fits you before installing anything.

Windows is the main platform, and the project calls the Mac version experimental. Expect missing details, and quit it from the menu bar if Caps Lock or other keys behave oddly. Accessibility permission is required, because the app has to read the keys and control the pointer.

Version 0.1.3 is a universal build for Apple silicon and Intel, made for macOS 11 or later. It is ad-hoc signed and not notarized, so the first launch has to be approved. The code may be used under the MIT License or Apache License 2.0, whichever you prefer.

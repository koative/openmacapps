---
name: "Cluxo"
summary: "Menu bar tool for presentations and screencasts: highlights the cursor, draws on screen, shows keystrokes and offers a magnifier."
category: "Productivity"
tags:
  - menu-bar
  - keyboard-shortcuts
  - customization
  - native
repository: "https://github.com/kykim79/Cluxo"
website: "https://github.com/kykim79/Cluxo"
license: "MIT"
licenseUrl: "https://github.com/kykim79/Cluxo/blob/main/LICENSE"
download: "https://github.com/kykim79/Cluxo/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/kykim79/Cluxo"
  - "https://github.com/kykim79/Cluxo/blob/main/LICENSE"
  - "https://github.com/kykim79/Cluxo/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/kykim79/Cluxo/main/Sources/Cluxo/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "kykim79"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Control+Option+D to draw on your screen during a talk, or press Control+Option+Comma to open a radial menu around the cursor. Cluxo keeps presentations and recordings clear with a colored cursor ring, click ripples, drag stretching, directional scroll arrows, and a glowing trail. You can also shake the mouse to find the pointer or display its coordinates. A spotlight dims the rest of the screen, and the magnifier zooms near the cursor from 1.5x to 4x.

A keystroke overlay displays pressed shortcuts at the bottom of the screen and can turn on automatically for unfamiliar external displays. Drawing mode switches between pen, line, arrow, rectangle, ellipse, highlighter, and numbered badge tools, with Command+Z to undo and Escape to clear and exit. A screenshot mode exposes the overlay to external tools like OBS or screencapture and resets to off when Cluxo restarts. Experimental trackpad gesture feedback relies on an unofficial MultitouchSupport API and starts off by default.

Cluxo requires macOS 13.0 or later. The README says the current build targets Apple silicon, while Intel Macs need a Universal build. Grant Accessibility and Input Monitoring permissions; Screen Recording is optional and only the magnifier uses it. Manual zip downloads require right-click Open or removing the quarantine flag with xattr to pass Gatekeeper, though the Homebrew cask strips it for you.

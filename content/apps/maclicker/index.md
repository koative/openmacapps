---
name: MaClicker
summary: "Clicks the left or right mouse button up to 100 times a second while a key toggles it or is held down."
category: Utilities
tags:
  - auto-clicker
  - automation
  - mouse
  - menu-bar
alternativeTo:
  - op-auto-clicker
repository: https://github.com/WorldOfBasti/MaClicker
website: https://github.com/WorldOfBasti/MaClicker
license: MIT
licenseUrl: https://github.com/WorldOfBasti/MaClicker/blob/main/LICENSE
download: https://github.com/WorldOfBasti/MaClicker/releases/latest
macos: "12"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/WorldOfBasti/MaClicker
  - https://github.com/WorldOfBasti/MaClicker/blob/main/LICENSE
  - https://github.com/WorldOfBasti/MaClicker/releases/tag/1.3.0
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/WorldOfBasti/MaClicker/releases/download/1.3.0/MaClicker.dmg
    credit: MaClicker contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Pick a key, a mouse button and a speed, and MaClicker clicks for you at the pointer. Speed is set in clicks per second, from 1 to 100, rather than as a delay between clicks.

The activation key works in one of three modes:

- Toggle starts clicking on the first press and stops on the next. A click limit can end the run earlier.
- Hold clicks only while the key is down.
- Lock keeps the mouse button pressed down instead of clicking, until you press the key again.

The key can stand alone or be combined with Control, Option, Shift or Command. It clicks the left or right button only. There is no option for pressing keyboard keys, or for the middle and side buttons some mice have. While it runs, the menu bar can show the average clicks per second.

OP Auto Clicker sets its pace as an interval and can click at a saved position. MaClicker always follows the pointer, but in Hold mode it stops the moment you let go of the key.

A setup window walks you through the permission macOS needs for clicks in other apps. On macOS 13 to 26 that is Accessibility; macOS 27 files it under other names, which the project page lists. Version 1.3.0 is notarized. It runs on macOS 12 or later, on Apple silicon and Intel, with an interface in English or German and updates through Sparkle.

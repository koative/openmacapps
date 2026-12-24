---
name: "TapBuddy"
summary: "Desktop pet in the menu bar that reacts to your keyboard and mouse input while you work."
category: "Utilities"
tags:
  - desktop-pet
  - menu-bar
  - keyboard
  - mouse
  - fun
alternativeTo:
  - bongo-cat
repository: "https://github.com/shaozhengmao/TapBuddy"
website: "https://github.com/shaozhengmao/TapBuddy"
license: "MIT"
licenseUrl: "https://github.com/shaozhengmao/TapBuddy/blob/main/LICENSE"
download: "https://github.com/shaozhengmao/TapBuddy/releases"
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/shaozhengmao/TapBuddy"
  - "https://github.com/shaozhengmao/TapBuddy/blob/main/LICENSE"
  - "https://github.com/shaozhengmao/TapBuddy/releases"
---

Press a key on the left side of your keyboard and a small pet in the bottom-right corner lifts its left paw. Hit a right-side key and the right paw rises; click the mouse and its mouth opens. Like Bongo Cat, TapBuddy reacts to keyboard and mouse input as you work.

TapBuddy stays in the status bar without taking a Dock spot, and you can drag its floating window anywhere on screen. A right-click menu switches skins, opens the skin folder in Finder, refreshes the list, or quits.

- Includes three built-in skins: an orange cat, a Shiba Inu, and a donkey.
- Supports custom skins stored in folders with transparent 448 by 320 PNG files for idle, left paw, and right paw states, plus an optional `skin.json`.
- Builds from source with Xcode 15 or later if you prefer not to download the release DMG.

Running TapBuddy needs Accessibility permission to watch global keyboard and mouse events through CGEvent Tap. The macOS 13 or later requirement is listed under building from source, and the app is a Chinese-language project. The developer says it does not record or upload any keystrokes. macOS quarantines the downloaded DMG, so you may need to right-click and choose Open, use Open Anyway in Privacy & Security, or clear the quarantine attribute in Terminal. The README is in Chinese.

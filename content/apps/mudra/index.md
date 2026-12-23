---
name: "Mudra"
summary: "Watches the camera for hand gestures and opens a link, runs a command or presses a key for each one."
category: "Utilities"
tags:
  - "gestures"
  - "menu-bar"
  - "camera"
  - "automation"
  - "accessibility"
repository: "https://github.com/AdithyanI/mudra"
website: "https://mudra.adithyan.io"
license: "MIT"
licenseUrl: "https://github.com/AdithyanI/mudra/blob/main/LICENSE"
download: "https://github.com/AdithyanI/mudra/releases/latest"
freeDownload: true
macos: "14.4"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/AdithyanI/mudra"
  - "https://mudra.adithyan.io"
assets:
  - path: ./assets/icon.png
    source: https://github.com/AdithyanI/mudra/releases/download/v0.5.18/Mudra-0.5.18.dmg
    credit: Adithyan Ilangovan
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hold up a hand in front of the camera and Mudra runs the action you tied to that gesture. It was made for hands-free dictation, where an open palm starts recording and a second sign sends the text. The action can be a link to open, a shell command or a key press.

Seven gestures are recognized: open palm, peace sign, thumbs up, thumbs down, horns, little finger and index finger. Each has its own switch and can do something different for the left and the right hand. All of them start switched off. Practice mode names what it sees without running anything, which helps before you connect a gesture to something important.

A gesture has to be held still for a moment, 0.2 seconds unless you change it. An open palm only counts when it faces the camera, so a hand raised in passing is ignored.

The camera light stays on while Mudra watches. It stops when you pause it, when the screen is off or locked, and after 30 minutes with no hand, typing or mouse movement. Frames are analyzed in memory with Apple's Vision framework, and the developer says they are never saved or sent. One request a day looks up the newest version number, and a setting turns it off.

- Camera access is required.
- Accessibility access is needed only for key presses.
- On an M4 Mac mini, the developer measured about 7% of one core with no hand in view.

Mudra is a notarized universal app for macOS 14.4 or later.

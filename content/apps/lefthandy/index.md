---
name: "LeftHandy"
summary: "Left-handed mouse setup for macOS: flips the cursors and swaps the mouse buttons."
category: "Utilities"
tags:
  - mouse
  - accessibility
  - menu-bar
repository: "https://github.com/writronic/LeftHandy"
website: "https://writronic.com/lefthandy/"
license: "GPL-3.0"
licenseUrl: "https://github.com/writronic/LeftHandy/blob/main/LICENSE"
download: "https://github.com/writronic/LeftHandy/releases/latest"
macos: "14"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/writronic/LeftHandy"
  - "https://github.com/writronic/LeftHandy/blob/main/LICENSE"
  - "https://github.com/writronic/LeftHandy/releases"
  - "https://writronic.com/lefthandy/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/writronic/LeftHandy/main/LeftHandy/Images.xcassets/AppIcon.appiconset/icon_1024x1024.png"
    credit: "writronic"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

When you hold a mouse in your left hand, LeftHandy mirrors system cursors and swaps left and right clicks so pointer tips and buttons match your grip. It handles arrows, pointers, resize handles, and crosshairs, while swapping clicks in real time through a low-level event tap without touching System Settings.

Everything stays in a menu bar dropdown with toggles for Active, Swap Mouse Buttons, and Start at Login, plus About and Quit. Flipped cursors reapply automatically after display changes, app switches, and wake from sleep, and both toggle states persist across restarts.

On first launch, a welcome window lets you click Allow for Accessibility to open System Settings, then detects the permission change automatically. Without Accessibility permission, the app cannot flip cursors or swap mouse buttons.

LeftHandy requires macOS 14 Sonoma or later and runs on Apple silicon and Intel as a universal binary that is signed, notarized, and stapled by Apple. Support for macOS 26 Tahoe is included. If you prefer building from source, you need Xcode 16 or newer and no external dependencies.

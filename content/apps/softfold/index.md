---
name: "Softfold"
summary: "Tilts and blurs the desktop away as the MacBook lid closes, following the hinge angle, and restores it on open."
category: "Utilities"
tags:
  - menu-bar
  - display
  - desktop
repository: "https://github.com/ReffWu/softfold"
website: "https://github.com/ReffWu/softfold"
license: "MIT"
licenseNotes: "Copyright (c) 2026 Noveum.ai (Hinge, the project Softfold was forked from) appears in the MIT license file alongside Reff Wu's copyright."
licenseUrl: "https://github.com/ReffWu/softfold/blob/main/LICENSE"
download: "https://github.com/ReffWu/softfold/releases/latest"
arch: apple-silicon
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/ReffWu/softfold"
  - "https://github.com/ReffWu/softfold/blob/main/LICENSE"
  - "https://github.com/ReffWu/softfold/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/ReffWu/softfold/main/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Reff Wu (Softfold)"
    license: "MIT; upstream app icon, trademarks retained"
---

Close your MacBook lid halfway and Softfold tilts your live desktop back with the hinge angle, blurs it from the top, and fades the edges dark. Lift the lid and the screen returns sharp. Pause partway and it eases back into focus.

Softfold reads the lid-angle sensor directly and renders the fold in Metal at 60 fps. It sets its open angle automatically, lets you recalibrate to any lid position, and toggles with Control, Option, and H.

- Captures the desktop only while closing or folded, then clears the recording indicator after opening.
- Supports Apple silicon MacBooks with a lid-angle sensor, though some models are unconfirmed; excludes M1 MacBook Air, 13-inch MacBook Pro, and MacBook Neo.
- Ships signed with a Developer ID and notarized by Apple.
- Keeps its overlay hidden while open so Touch ID and Apple Pay prompts still work.

Softfold needs macOS 14 or later, an Apple silicon MacBook with the sensor, and Screen Recording permission. Intel and desktop Macs are not supported. Video frames stay in memory and never leave your Mac. Once a day it sends an anonymous heartbeat with a random ID, versions, Mac model, and daily fold flag. Turn this off in the Softfold window.

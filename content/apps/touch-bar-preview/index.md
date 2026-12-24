---
name: "Touch Bar Preview"
summary: "Shows your own image on the Touch Bar of a MacBook Pro, a small open-source app last released in 2018."
category: "Design"
tags:
  - touch-bar
  - design
  - preview
repository: "https://github.com/touchbar/Touch-Bar-Preview"
website: "https://touchbar.github.io"
license: "MIT"
licenseUrl: "https://github.com/touchbar/Touch-Bar-Preview/blob/master/LICENSE"
download: "https://github.com/touchbar/Touch-Bar-Preview/releases/latest"
macos: "10.12"
arch: intel
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "No release since October 2018 (checked 2026-11-06)."
icon: "./assets/icon.png"
sources:
  - "https://github.com/touchbar/Touch-Bar-Preview"
  - "https://github.com/touchbar/Touch-Bar-Preview/blob/master/LICENSE"
  - "https://github.com/touchbar/Touch-Bar-Preview/releases"
  - "https://touchbar.github.io"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/touchbar/Touch-Bar-Preview/master/Touch%20Bar%20Preview/Touch%20Bar%20Preview/Assets.xcassets/AppIcon.appiconset/App-Icon-512.png"
    credit: "Alexander Käßner"
    license: "MIT; upstream app icon, trademarks retained"
---

Drag a PNG or JPEG image onto Touch Bar Preview or its Dock icon to see your design on a MacBook Pro Touch Bar.

- Expects files sized 2170 by 60 pixels, equal to 1085 by 30 points on the Retina Touch Bar.
- Stretches larger or smaller images to fit the app region instead of cropping or padding them.
- Overlays the system Esc button and Control Strip on top of your design, so you don't need to leave room for them.
- Supports macOS Mojave dark mode and points to the author's macOS UI Kit, which is also linked in the app.

Apps cannot hide the system Control Strip on the right side of the Touch Bar. According to Apple documentation quoted in the README, only the user can hide it to give the frontmost app the full width.

The download requires macOS 10.12.2 or higher and targets Intel Macs. Development stopped years ago: the latest release shipped in October 2018, and the last push to the repository was in July 2019. The download is not notarized, so macOS blocks the first launch until you allow it in System Settings.

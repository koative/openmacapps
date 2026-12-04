---
name: "Chronoface"
summary: "Turns the screen saver into an analog watch face, with 16 dial themes, a glowing night mode and live weather."
category: "Utilities"
tags:
  - screensaver
  - clock
  - customization
repository: "https://github.com/qwq-qwq/Chronoface"
website: "https://chronoface.perek.rest"
license: "MIT"
licenseUrl: "https://github.com/qwq-qwq/Chronoface/blob/main/LICENSE"
download: "https://github.com/qwq-qwq/Chronoface/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/qwq-qwq/Chronoface"
  - "https://github.com/qwq-qwq/Chronoface/blob/main/LICENSE"
  - "https://github.com/qwq-qwq/Chronoface/releases/tag/v1.1.13"
  - "https://chronoface.perek.rest"
assets:
  - path: ./assets/icon.png
    source: https://github.com/qwq-qwq/Chronoface/blob/main/Chronoface/ChronofaceApp/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png
    credit: Chronoface contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Chronoface shows an analog watch face whenever your screen saver starts. You pick a dial, a movement and a night style, and the clock fills the screen with the time, an optional date window and the current weather.

- Sixteen dial themes run from classic white and black to pastel colours such as pistachio, lavender and salmon.
- The second hand moves as a smooth quartz sweep, a mechanical tick or a plain digital step.
- Night mode lights the hands and markers in one of 14 glow colours, with adjustable intensity.
- Auto mode switches between day and night at local sunrise and sunset, computed from your city without a network call.
- A custom background can be any image or your current desktop picture, with a dimming slider.

The installer package is notarized by Apple and holds a Universal build for Apple silicon and Intel. On macOS 14 and later it installs a small Chronoface app with the screen saver extension, and settings live in that app because the newer screen saver format has no Options button. On macOS 13 the same package installs a classic `.saver` bundle that has its Options button in System Settings.

After installing, choose Chronoface under Screen Saver in System Settings. A browser version of the same clock runs on the project's website as a live demo.

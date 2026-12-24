---
name: "viewio"
summary: "Screen recorder that adds automatic zoom, cursor styling, motion blur, camera overlay and backgrounds."
category: "Media"
tags:
  - screen-recorder
  - video
  - screenshots
alternativeTo:
  - screen-studio
repository: "https://github.com/thisisommore/viewio"
website: "https://github.com/thisisommore/viewio"
license: "MIT"
licenseUrl: "https://github.com/thisisommore/viewio/blob/main/LICENSE"
download: "https://github.com/thisisommore/viewio/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/thisisommore/viewio"
  - "https://github.com/thisisommore/viewio/blob/main/LICENSE"
  - "https://github.com/thisisommore/viewio/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/thisisommore/viewio/releases/download/v1.3.0/viewio-macos-arm64.dmg"
    credit: "Om More"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Return on the start screen to record a display or single window through ScreenCaptureKit, then edit the take inside viewio. You pick a capture resolution up to 4K without upscaling past your display, set a frame rate, and toggle system audio, microphone, or a corner-snapped camera overlay independently. A menu bar control lets you stop or discard a take without returning to the main window.

Press Command-E to export after trimming and retiming clips, or Command-N to start a new recording. Auto zoom groups clicks and pauses into focus scenes, much like Screen Studio, but viewio is open source under the MIT license.

- Adjusts manual zoom ranges with custom depth, entry and exit easing, and fixed or cursor-following focus.
- Redraws the pointer with native or custom styles, click effects, and adjustable size and motion.
- Adds motion blur trails on cursor and zoom camera moves.
- Places bundled wallpapers, a custom image, or a solid color behind the recording, fitted to an exact output resolution.

You need macOS 26 or later and an Apple silicon Mac for the signed, notarized arm64 release disk image. Screen Recording permission is required, while camera and microphone access are used only when enabled. Hiding the cursor while typing requires Input Monitoring, which is only in the direct build because Mac App Store rules forbid it. viewio reads only the timing of your typing and never stores which keys you press.

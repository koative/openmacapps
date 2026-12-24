---
name: IdleScreen
summary: Turns your screen saver into procedural scenes or a live camera feed drawn as animated characters.
category: Utilities
tags:
  - screensaver
  - metal
  - camera
repository: https://github.com/CodesWhat/idlescreen
website: https://idlescreen.codeswhat.com
license: MIT
licenseUrl: https://github.com/CodesWhat/idlescreen/blob/main/LICENSE
download: https://github.com/CodesWhat/idlescreen/releases/latest
freeDownload: true
macos: '26'
arch: apple-silicon
homebrew: codeswhat/tap/idlescreen
featured: false
added: '2026-12-24'
verified: '2026-12-24'
sources:
  - https://github.com/CodesWhat/idlescreen
  - https://github.com/CodesWhat/idlescreen/blob/v0.7.0/README.md
  - https://github.com/CodesWhat/idlescreen/blob/v0.7.0/LICENSE
  - https://github.com/CodesWhat/idlescreen/releases/tag/v0.7.0
  - https://idlescreen.codeswhat.com
assets:
  - path: ./assets/icon.png
    source: https://github.com/CodesWhat/idlescreen/blob/v0.7.0/Products/IdleScreenApp/Assets.xcassets/AppIcon.appiconset/AppIcon-512.png
    credit: IdleScreen contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Pick a scene in the companion app, apply it, and IdleScreen draws it as a field of animated characters when your Mac sits idle. The same renderer runs in the app and in the screen saver, so the preview matches what you get.

There is plenty to choose from:

- 20 procedural patterns
- sand and water simulations
- a 3D planted aquarium with a tank editor
- your live camera

You can span one image across several displays, run one per display or focus on a single screen. Saved Looks keep your colour, scale and motion settings.

Camera access is requested only when you choose a camera effect. A separate helper captures the frames, and they are never sent over the network. Optional overlays show whether Codex or Claude is working, without reading prompts or responses.

Some paths have only been tested with automated checks, including sleep and wake, reboot and several displays at once. Report anything that breaks on the project's issue tracker.

IdleScreen needs macOS 26 on Apple silicon. It has not been tested on macOS 27.

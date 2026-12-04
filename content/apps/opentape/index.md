---
name: "OpenTape"
summary: "Records a display, window or area with auto zoom and a smoothed cursor, then exports the clip as MP4 or GIF."
category: "Media"
tags:
  - screen-recorder
  - screen-recording
  - video
  - gif
  - tauri
alternativeTo:
  - screen-studio
repository: "https://github.com/aidankmcalister/OpenTape"
website: "https://opentape.app"
license: "MIT"
licenseUrl: "https://github.com/aidankmcalister/OpenTape/blob/main/LICENSE"
download: "https://github.com/aidankmcalister/OpenTape/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "aidankmcalister/tap/opentape"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/aidankmcalister/OpenTape"
  - "https://github.com/aidankmcalister/OpenTape/blob/main/LICENSE"
  - "https://github.com/aidankmcalister/OpenTape/releases/tag/v0.2.0"
  - "https://opentape.app"
  - "https://github.com/aidankmcalister/homebrew-tap/blob/main/Casks/opentape.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/aidankmcalister/OpenTape/releases/download/v0.2.0/OpenTape.dmg
    credit: OpenTape contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

OpenTape records your screen for demos, pull requests and posts. Pick a display, a window or an area from a floating bar, press Record, and stop when you are done. A preview opens at once, from which you copy the clip into a post, save it or open the editor.

While you record, OpenTape notes where you click and type and suggests zooms there, following the cursor while zoomed in. The cursor itself is smoothed and can take one of several styles with optional click effects. The microphone and system audio can be captured with the picture.

- Frame the recording on a gradient, a colour or a picture, at Auto, 16:9, 9:16, 1:1 or 4:5.
- Cut, trim, speed up and blur parts, with undo and a Command-K action list.
- Export MP4 or GIF up to 4K at 60 frames per second, to a file or the clipboard.

There is no account. Anonymous usage reports stay off until you turn them on, and the app checks GitHub for updates.

Screen Studio adds automatic zooms and a smoothed cursor to recordings as a paid app. OpenTape covers that core with a lighter editor and is early, at version 0.2.0.

It is built with Tauri and needs an Apple silicon Mac with macOS 15 or later. The download is signed and notarized, and a Homebrew tap installs it.

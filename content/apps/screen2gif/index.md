---
name: "screen2gif"
summary: "Records the screen or a region and saves a short GIF that skips the moments when nothing moves."
category: "Media"
tags:
  - "gif"
  - "screen-recorder"
  - "screen-recording"
  - "menu-bar"
  - "video"
repository: "https://github.com/bubble-wu/screen2gif"
website: "https://github.com/bubble-wu/screen2gif"
license: "MIT"
licenseUrl: "https://github.com/bubble-wu/screen2gif/blob/main/LICENSE"
download: "https://github.com/bubble-wu/screen2gif/releases/latest"
freeDownload: true
macos: "15"
arch: "apple-silicon"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/bubble-wu/screen2gif"
assets:
  - path: ./assets/icon.png
    source: https://github.com/bubble-wu/screen2gif/releases/download/v1.7.1/screen2gif-v1.7.1-macOS-arm64.dmg
    credit: bubble-wu
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

screen2gif records what happens on your screen and turns it into a GIF small enough to drop into a chat or a bug report. Press ⇧⌘6 for the full screen or ⇧⌘7 to drag out a region, and ⇧⌘8 to stop. The finished file lands on the Desktop and is shown in Finder.

It keeps the size down by leaving things out. Only frames that change are stored, long waits are shortened, and still edges around the action are cropped away. You can choose between three quality levels, set the output folder and stamp a text or emoji watermark on the picture.

A second mode, still in beta, goes the other way. It keeps the full frame rate, zooms in on the cursor, puts a gradient behind the window and can write an MP4 as well. Those files are much larger.

Before you download it, know that:

- Node.js 18 or later and ffmpeg must be installed. A menu item adds both through Homebrew.
- Menus and settings are in Chinese, although the project has an English introduction.
- Screen Recording permission is required, followed by a restart of the app.
- The build is not notarized, so macOS asks you to approve it in Privacy & Security.

The same source code contains a command that converts existing videos or records while a script runs. The app is for Apple silicon and macOS 15 or later; on Intel you would have to build it yourself. It has no connection with ScreenToGif for Windows, which has an editor for single frames that this app lacks.

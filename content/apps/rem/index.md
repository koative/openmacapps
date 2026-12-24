---
name: rem
summary: "Records what appears on your screen locally, then scrubs back through it and searches its recognized text."
category: Productivity
tags:
- screen-recording
- search
- ocr
- history
- local-first
repository: https://github.com/jasonjmcghee/rem
website: https://jasonjmcghee.github.io/rem-homepage/
license: MIT
licenseUrl: https://github.com/jasonjmcghee/rem/blob/main/LICENSE
download: https://github.com/jasonjmcghee/rem/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
- https://github.com/jasonjmcghee/rem
- https://github.com/jasonjmcghee/rem/blob/main/LICENSE
- https://github.com/jasonjmcghee/rem/releases
assets:
- path: ./assets/icon.png
  source: https://raw.githubusercontent.com/jasonjmcghee/rem/main/rem/Assets.xcassets/AppIcon.appiconset/AppIcon256x256.png
  credit: Jason McGhee and rem contributors
  license: MIT repository asset; rem name and icon retained by the author
---

When you need to recover text you saw earlier without keeping extra tabs open, rem records your screen every 2 seconds and lets you search it. Press Cmd + Scroll Up to open a full-screen timeline, select and copy text from past frames with Live Text, filter keyword searches by application, or copy recent screen context for pasting into an LLM.

Treat rem as an early experiment rather than finished software. The author calls it very alpha, asks for contributors, and has not pushed an update since May 2024. Releases include both Apple silicon and Intel downloads, though the README notes it has only been tested on Apple silicon. If you update from an older copy, you may need to remove and re-grant Screen Recording permission.

Click the brain icon and choose Start Remembering, then grant Screen Recording access. Because continuous recording captures sensitive material, you can open the SQLite database and video recordings in `~/Library/Containers/today.jason.rem/Data/Library/Application Support/today.jason.rem` with Show Me My Data, or wipe them with Purge All Data.

The developer says rem stays completely local with no telemetry, tracking, or analytics of any kind. External and multiple monitors have only basic support. You can also build it yourself in Xcode after cloning the repository with submodules.

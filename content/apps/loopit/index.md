---
name: "LoopIt"
summary: "Records your clicks, typing and scrolling once and repeats them as often as you like."
category: "Productivity"
tags:
  - automation
  - macros
  - mouse
  - keyboard
alternativeTo:
  - tinytask
repository: "https://github.com/taeStyle/LoopIt"
website: "https://itchworks.net/loopit"
license: "MIT"
licenseUrl: "https://github.com/taeStyle/LoopIt/blob/main/LICENSE"
download: "https://github.com/taeStyle/LoopIt/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/taeStyle/LoopIt"
  - "https://github.com/taeStyle/LoopIt/blob/main/LICENSE"
  - "https://github.com/taeStyle/LoopIt/releases/tag/v1.1"
  - "https://itchworks.net/loopit"
assets:
  - path: ./assets/icon.png
    source: https://github.com/taeStyle/LoopIt/releases/download/v1.1/LoopIt-1.1.dmg
    credit: LoopIt contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Press F8, do a task with the mouse and keyboard, and press F8 again. LoopIt has now recorded every click, key press, drag and scroll with its timing. Press F9 to play it back, and F9 once more to stop.

Four settings control the repetition:

- how many times to run, where 0 means until you stop it
- how long to wait between runs
- a time limit in minutes, so a forgotten loop ends by itself
- whether playback stops as soon as you touch the keyboard or mouse

Recordings are kept in a list and can be renamed or moved to the Trash. A recording may switch between apps. The Mac stays awake while one is being made or played.

TinyTask does this on Windows and has no Mac version. As with TinyTask, there is no script to edit and no image recognition: LoopIt remembers positions on the screen. If a window has moved since you recorded, the clicks land in the wrong place. Try a new recording with a few repeats first.

LoopIt needs the Accessibility permission, which macOS requires for reading and sending input. Text typed into password fields is not recorded. Recordings stay in your Library folder, and the app goes online only to check for updates.

It needs macOS 14 or later on Apple silicon, and has only been tested on macOS 27 so far. The build is signed with the developer's own certificate and not notarized. If macOS blocks it, choose Open Anyway in Privacy & Security.

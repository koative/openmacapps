---
name: "uvim"
summary: "Vim-style modal editing in the text fields of any Mac app, run from a menu bar app."
category: "Productivity"
tags:
  - vim
  - text-editor
  - keyboard
  - menu-bar
repository: "https://github.com/celve/uvim"
website: "https://uvim.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/celve/uvim/blob/main/LICENSE"
download: "https://github.com/celve/uvim/releases/latest"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/celve/uvim"
  - "https://github.com/celve/uvim/blob/main/LICENSE"
  - "https://github.com/celve/uvim/releases/latest"
  - "https://uvim.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/celve/uvim/releases/download/v1.1.2/uvim-1.1.2.zip
    credit: uvim contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Press Esc or Control-[ in a Mac text field to enter Vim Normal mode without per-app plugins. The app supports Normal and Insert modes in native apps like Notes and TextEdit, plus Chrome, Dia, Linear, and Notion, and Visual mode where it can read the field. It covers motions, counts, operators, word objects, registers, marks, search and `.` repeat. Commands that start with `:` and macros do not work; they beep.

Where a field rejects direct writes, uvim sends keys, verifies results when readable, undoes failures, and remembers what works until the app updates. Fields start in Insert mode, and apps keep every Command and Option shortcut. The menu bar sets each app to Auto, Off, or Force; terminals and code editors start Off, and password fields are never touched.

The app requires macOS 14 or later and Accessibility permission, adding Input Monitoring only when macOS refuses its tap. Releases are signed, notarized, and update via Sparkle or Homebrew, with an optional beta toggle that never downgrades. The developer states it has no networking code beyond update checks that ask first.

Users of the older mvim name must migrate by hand because the rename changed the bundle identifier. Building from source requires Xcode 26 or later, XcodeGen 2.45.1 or later, and an Apple Development signing certificate.

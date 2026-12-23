---
name: "Cabinet"
summary: "Sorts menu bar icons into named rows and switches between them with a click or a keyboard shortcut."
category: "Utilities"
tags:
  - menu-bar
  - customization
  - keyboard-shortcuts
  - organization
alternativeTo:
  - bartender
repository: "https://github.com/Q1ngSong/Cabinet"
website: "https://q1ngsong.github.io/Cabinet/"
license: "GPL-3.0-only"
licenseUrl: "https://github.com/Q1ngSong/Cabinet/blob/main/LICENSE"
download: "https://github.com/Q1ngSong/Cabinet/releases/latest"
macos: "27"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "q1ngsong/tap/cabinet"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/Q1ngSong/Cabinet"
  - "https://github.com/Q1ngSong/Cabinet/blob/main/LICENSE"
  - "https://github.com/Q1ngSong/Cabinet/releases/tag/v1.3.2"
  - "https://q1ngsong.github.io/Cabinet/"
  - "https://github.com/Q1ngSong/Cabinet/blob/main/docs/MENUBAR_APIS.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Q1ngSong/Cabinet/blob/main/Configuration/Cabinet.icns
    credit: Cabinet contributors
    license: GPL-3.0-only; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Cabinet divides your menu bar icons into rows, such as Work and Play, and shows one row at a time. Click its icon to move to the next row, or press Option-1 to Option-9 to jump to a particular one. Icons you leave out of the rows stay visible all the time.

That is the difference from Bartender, which hides the icons you rarely need and reveals them on demand. Cabinet swaps the whole set to match what you are doing.

You arrange everything in Settings by dragging icons into rows and choosing Apply. The same icon can live in several rows, although all icons of one app appear and disappear together. Rows can also hold shortcuts to apps and folders. Right-click the menu bar icon for a tray that lists every row, or choose Show all icons when you have lost one.

A tutorial with a sample menu bar lets you practice before touching your own. A beta feature can keep an app's icon visible while it displays an unread count, for WeChat, QQ and NetEase Mail Master.

Cabinet needs the Accessibility permission, but not Screen Recording. It relies on private macOS interfaces, so a system update can break it. When you quit it, your menu bar returns to its former state.

It runs only on Apple silicon Macs with macOS 27. The release has no Developer ID signature and is not notarized; macOS asks you to approve it in Privacy & Security.

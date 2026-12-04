---
name: "Stedding"
summary: "Chromium browser with tabs in a sidebar, Spaces, pinned tabs, folders and a command bar, and a one-step import from Arc."
category: "Internet"
tags:
  - browser
  - chromium
  - vertical-tabs
  - workspaces
alternativeTo: ["arc"]
repository: "https://github.com/ysalitrynskyi/stedding-browser"
website: "https://stedding.dev"
license: "BSD-3-Clause"
licenseUrl: "https://github.com/ysalitrynskyi/stedding-browser/blob/main/LICENSE"
download: "https://github.com/ysalitrynskyi/stedding-browser/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
homebrew: "ysalitrynskyi/stedding/stedding"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ysalitrynskyi/stedding-browser"
  - "https://github.com/ysalitrynskyi/stedding-browser/blob/main/LICENSE"
  - "https://github.com/ysalitrynskyi/stedding-browser/releases/tag/v0.7.5"
  - "https://stedding.dev"
  - "https://github.com/ysalitrynskyi/homebrew-stedding/blob/main/Casks/stedding.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ysalitrynskyi/stedding-browser/blob/main/branding/mac/app.icns
    credit: Stedding contributors
    license: BSD-3-Clause; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Stedding puts a Chromium browser into the layout Arc made familiar: tabs live in a sidebar, grouped into Spaces you switch with a two-finger swipe or Control and a number. Essentials sit as cards at the top, pinned tabs and nested folders below them, and Command-T opens a command bar that finds any tab in any Space. Drag a tab onto the page for a split view, or let a link open in a Peek over the current page.

If Arc is installed, the first start offers to move everything across: Spaces, essentials, pinned tabs, folders, open tabs, history and passwords. It reads Arc's files on disk and sends nothing anywhere. Arc's closed code and required account are the main differences, and The Browser Company has said Arc stops working on December 22, 2026. Bookmarks and passwords also come in from Chrome, Edge, Brave, Vivaldi, Opera and Dia, and from Safari's export file.

A few things go past Arc. A Space can keep its own cookies, so one site stays signed in as two accounts in two Spaces. A single switch draws every website dark. Any page can become an app with its own window. The sidebar syncs through a folder you already sync, or WebDAV or S3 storage, since there is no Stedding server. Link cleaning and an ad blocker are built in and stay off until you choose them.

Netflix, Disney+ and other sites that need Widevine do not play yet. They show a button that opens the page in Safari.

The Mac build is for Apple silicon only and needs macOS 13 or later. Version 0.7.5 is signed and notarized, and the developer's Homebrew tap installs it too.

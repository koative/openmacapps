---
name: "Camber"
summary: "Browses the web with Arc's vertical sidebar, spaces, pinned tabs and command bar, and imports your Arc spaces and folders."
category: "Internet"
tags:
  - browser
  - vertical-tabs
  - chromium
  - tabs
  - cross-platform
alternativeTo: ["arc"]
repository: "https://github.com/yuvrajangadsingh/camber"
website: "https://www.yuvrajangadsingh.com/camber"
license: "GPL-3.0"
licenseUrl: "https://github.com/yuvrajangadsingh/camber/blob/main/LICENSE"
download: "https://github.com/yuvrajangadsingh/camber/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
homebrew: "yuvrajangadsingh/tap/camber"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/yuvrajangadsingh/camber"
  - "https://github.com/yuvrajangadsingh/camber/blob/main/LICENSE"
  - "https://github.com/yuvrajangadsingh/camber/releases/tag/v0.6.5"
  - "https://github.com/yuvrajangadsingh/homebrew-tap/blob/main/Casks/camber.rb"
  - "https://arc.net/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/yuvrajangadsingh/camber/blob/main/build/icon.png
    credit: Yuvraj Angad Singh
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Camber keeps your tabs in a sidebar on the left, split into spaces you switch between with a swipe or Control and a number. Each space has its own profile, so logins stay apart, and spaces can share a profile as they did in Arc. Favorites sit as icons at the top, pinned tabs and nested folders below them, and today's tabs at the bottom.

Command-T opens a command bar that takes a web address, a DuckDuckGo search, an open tab or a page from history. Unpinned tabs you have not opened for 12 hours are archived, and a list brings them back. Split view puts two tabs of a space side by side, and Shift-click peeks at a favorite over the page.

File, Import from Arc reads Arc's own sidebar file and brings over spaces with their colors, profiles, favorites, pinned tabs with their custom names, folders and the last 5,000 history entries. That is the main difference from Arc itself: Camber is open source and built on Electron, so it gets Chromium updates with each Electron release. Tabs you have not looked at for an hour give their memory back while staying in the sidebar. There are no AI features.

Camber has separate builds for Apple silicon and Intel and needs macOS 13 or later. Version 0.6.5 is ad-hoc signed and not notarized. The developer's Homebrew tap installs it without the first-launch warning.

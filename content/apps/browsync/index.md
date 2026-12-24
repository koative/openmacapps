---
name: "BrowSync"
summary: "Routes links to Safari, Chromium browsers or Firefox by rule and syncs bookmarks and tabs locally between them."
category: "Internet"
tags:
  - browser
  - bookmarks
  - sync
repository: "https://github.com/chentao1006/BrowSync"
website: "https://browsync.ct106.com/"
license: "MIT"
licenseUrl: "https://github.com/chentao1006/BrowSync/blob/main/LICENSE"
download: "https://github.com/chentao1006/BrowSync/releases/latest"
macos: "14"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/chentao1006/BrowSync"
  - "https://github.com/chentao1006/BrowSync/blob/main/LICENSE"
  - "https://github.com/chentao1006/BrowSync/releases"
  - "https://browsync.ct106.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/chentao1006/BrowSync/releases/download/v1.3.1/BrowSync.dmg
    credit: BrowSync contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Move between Safari, Firefox, and Chromium browsers on one Mac while keeping bookmarks, logins, and tabs in step. BrowSync acts as your default browser to route links by domain, URL pattern, query string, source app, or time of day. It recognizes major browsers including Arc, Brave, Chrome, Edge, and Vivaldi, and lets you add custom Chromium apps.

You install companion extensions from the Chrome Web Store or Firefox Add-ons, while the Safari extension ships inside the app. Chrome and Firefox browsers need one-time approval in the main app before syncing, and you can reset approvals in General Settings. BrowSync is also available on the Mac App Store.

- Bookmarks sync into a dedicated folder per browser, leaving your other folders untouched.
- Cookies, localStorage, and sessionStorage sync across browsers to keep you signed in.
- Active tabs appear across browsers with incognito tabs, non-HTTP pages, and duplicate URLs filtered out.
- Sync strategies cover one-way master-slave, last-write-wins, and two-way merging, with whitelist and blacklist rules per site.

BrowSync requires macOS 14 or later; building from source also needs Xcode 15+, Swift 5.10+, and XcodeGen 2.40+. Browsing data stays local through a WebSocket listener on `127.0.0.1:62333` and `[::1]:62333`, with no external servers. Local native programs can forge an extension Origin, and registration uses a self-reported browser ID. Routing rules and settings sync across Macs through iCloud.

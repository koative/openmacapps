---
name: "Hacker Menu"
summary: "Displays top Hacker News stories from Y Combinator in the macOS menu bar; last released in October 2015."
category: "Internet"
tags:
  - menu-bar
  - feeds
  - reading
repository: "https://github.com/owenthereal/hacker-menu"
website: "https://github.com/owenthereal/hacker-menu"
license: "MIT"
licenseUrl: "https://github.com/owenthereal/hacker-menu/blob/master/LICENSE"
download: "https://github.com/owenthereal/hacker-menu/releases/latest"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/owenthereal/hacker-menu"
  - "https://github.com/owenthereal/hacker-menu/blob/master/LICENSE"
  - "https://github.com/owenthereal/hacker-menu/releases"
  - "https://raw.githubusercontent.com/owenthereal/hacker-menu/master/README.md"
  - "https://raw.githubusercontent.com/owenthereal/hacker-menu/master/src/index.js"
  - "https://raw.githubusercontent.com/owenthereal/hacker-menu/master/src/server/story_manager.js"
  - "https://raw.githubusercontent.com/owenthereal/hacker-menu/master/src/model/story_type.js"
  - "https://github.com/owenthereal/hacker-menu/releases/tag/v1.1.5"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/owenthereal/hacker-menu/blob/master/images/Icon@1024.icns"
    credit: "Jingwen Owen Ou and Hacker Menu contributors"
    license: "MIT; upstream app icon, trademarks retained"
maintenance: "unmaintained"
maintenanceNote: "No release since October 2015 and no commit since December 2015, as of 6 November 2026."
---

Scan top Hacker News stories from your menu bar without keeping a browser tab open. Hacker Menu sits in the macOS menu bar and delivers links from Y Combinator's news aggregator using Electron and Node.js.

The most important limit is age. The last release, v1.1.5, shipped in October 2015 on Electron 0.33.4, and the repository received its last push in October 2018. Running an unmaintained Electron binary from 2015 exposes your Mac to unpatched browser-engine flaws.

Get the prebuilt Mac zip archive from the GitHub releases page. The README still links to the older jingweno repository path, though the project now lives under owenthereal. If you prefer building from source, you need Node.js or io.js and npm. Packaging a signed build with the release script requires a signing certificate.

The app fetches stories over the network from Hacker News. Only an OS X build is available; Windows and Linux builds were listed as work in progress. It is an Intel build, which Apple silicon Macs run through Rosetta 2.

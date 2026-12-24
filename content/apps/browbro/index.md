---
name: "BrowBro"
summary: "Lets you pick which installed browser opens each link you click on your Mac."
category: "Internet"
tags:
  - browser
  - links
  - automation
repository: "https://github.com/tiagomoraes/browbro"
website: "https://browbro.tiagomoraes.cloud"
license: "MIT"
licenseUrl: "https://github.com/tiagomoraes/browbro/blob/develop/LICENSE"
download: "https://github.com/tiagomoraes/browbro/releases/latest"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/tiagomoraes/browbro"
  - "https://github.com/tiagomoraes/browbro/blob/develop/LICENSE"
  - "https://github.com/tiagomoraes/browbro/releases"
  - "https://browbro.tiagomoraes.cloud"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/tiagomoraes/browbro/develop/Resources/AppIcon.icns"
    credit: "Tiago Moraes"
    license: "MIT; upstream app icon, trademarks retained"
---

Click a link and BrowBro lets you choose which installed browser opens it. It also finds your Chrome profiles after macOS asks once for permission to read other apps' data.

BrowBro requires macOS 14 or later. The DMG on GitHub is signed with an Apple Developer ID and notarized, so it opens without a Gatekeeper warning. You can also install it through Homebrew. That build updates itself in place using Sparkle, with options in Settings to check manually or automatically, plus a menu bar item.

A separate Mac App Store build is sandboxed, leaves out Sparkle, and updates through the store instead. In that sandboxed version, finding Chrome profiles requires selecting Chrome's folder once in an open panel. Switching between the GitHub and Mac App Store builds works, though your settings and permissions start over.

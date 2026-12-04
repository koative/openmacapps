---
name: "Zigzag"
summary: "Web browser on WebKit with tabs in a sidebar grouped into spaces, Chrome extensions and an importer for Arc."
category: "Internet"
tags:
  - browser
  - vertical-tabs
  - workspaces
  - privacy
  - extensions
alternativeTo: ["arc"]
repository: "https://github.com/ZigaoWang/zigzag"
website: "https://zigzagbrowser.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/ZigaoWang/zigzag/blob/main/LICENSE"
download: "https://github.com/ZigaoWang/zigzag/releases/latest"
macos: "15.4"
arch: both
notarized: true
homebrew: "zigaowang/tap/zigzag"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ZigaoWang/zigzag"
  - "https://github.com/ZigaoWang/zigzag/blob/main/LICENSE"
  - "https://github.com/ZigaoWang/zigzag/releases/tag/v0.10.3"
  - "https://zigzagbrowser.com"
  - "https://github.com/ZigaoWang/homebrew-tap/blob/main/Casks/zigzag.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ZigaoWang/zigzag/releases/download/v0.10.3/Zigzag-0.10.3.dmg
    credit: Zigzag contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Zigzag keeps your tabs in a sidebar on the left or right of the window and sorts them into spaces, each with its own colour, icon, pinned tabs and folders. You swipe on the sidebar to move between spaces, and ⌘T or ⌘L opens a command bar that finds open tabs, history and sites. It is written in Swift on the WebKit engine that ships with macOS, yet it installs Chrome extensions straight from the Chrome Web Store.

- Split view puts up to four tabs side by side when you drag a tab onto the page's edges or corners.
- Profiles keep work and personal sign-ins apart, and a site can be sent to a chosen space every time it opens.
- Zigzag Mini opens a small window for a quick page, and links from other apps land there first.
- Ad blocking is on from the start, using EasyList, EasyPrivacy and uBlock Origin filter lists, and cookie pop-ups are declined for you.
- Passwords and passkeys live in the Mac's Keychain.

Arc, from The Browser Company, gave Zigzag its layout of spaces, pinned tabs and a sidebar. The difference is the engine: Arc runs on Chromium and is closed source, while Zigzag is open source and builds on WebKit. Import from Another Browser brings Arc's spaces, pinned tabs, history, passwords and extensions across.

The download is a Universal build for Apple silicon and Intel Macs running macOS 15.4 or later. It is signed with a Developer ID and notarized by Apple. Protected video plays through WebKit's FairPlay support, so services that work in Safari also work here.

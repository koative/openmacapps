---
name: "Apple Juice"
summary: "Battery gauge that estimates remaining battery time and notifies you at charge levels you choose, with a Today widget."
category: "Utilities"
tags:
  - battery
  - menu-bar
  - notifications
repository: "https://github.com/raphaelhanneken/apple-juice"
website: "https://github.com/raphaelhanneken/apple-juice"
license: "MIT"
licenseUrl: "https://github.com/raphaelhanneken/apple-juice/blob/master/LICENSE"
download: "https://github.com/raphaelhanneken/apple-juice/releases/latest"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "No commit since April 2021 (checked 2026-11-06)."
icon: "./assets/icon.png"
sources:
  - "https://github.com/raphaelhanneken/apple-juice"
  - "https://github.com/raphaelhanneken/apple-juice/blob/master/LICENSE"
  - "https://github.com/raphaelhanneken/apple-juice/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/raphaelhanneken/apple-juice/master/AppleJuice/Assets.xcassets/AppIcon.appiconset/icon-1024.png"
    credit: "Raphael Hanneken"
    license: "MIT; upstream app icon, trademarks retained"
---

Check how long your Mac battery will last and get alerts at charge levels you pick. Apple Juice shows estimated remaining time in its SwiftUI menu view. Extra details stay hidden until needed.

A Today Widget puts your current battery status where you can glance at it without crowding your screen. Apple Juice uses the MIT license.

- Trigger notifications at several charge percentages you choose.
- Install via Homebrew with `brew install --cask apple-juice`, or build the source yourself with Carthage and `carthage bootstrap`.
- Allow the unsigned app on first launch because the developer lacks a paid Apple Developer account.

The last release came out in December 2020, and the repository's last push was August 2022. Avoid the README advice to run `sudo spctl --master-disable`, which weakens Gatekeeper for your whole Mac, and clear the quarantine flag with `xattr -cr` on the app bundle instead so it targets only Apple Juice.

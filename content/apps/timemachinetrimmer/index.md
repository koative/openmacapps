---
name: "TimeMachineTrimmer"
summary: "Deletes old Time Machine backups and snapshots you select to free space on a Time Machine volume."
category: "Utilities"
tags:
  - backup
  - storage
  - cleanup
  - disk-usage
repository: "https://github.com/ricardoleal/TimeMachineTrimmer"
website: "https://github.com/ricardoleal/TimeMachineTrimmer"
license: "MIT"
licenseUrl: "https://github.com/ricardoleal/TimeMachineTrimmer/blob/main/LICENSE"
download: "https://github.com/ricardoleal/TimeMachineTrimmer/releases/latest"
macos: "14.4"
notarized: false
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/ricardoleal/TimeMachineTrimmer"
  - "https://github.com/ricardoleal/TimeMachineTrimmer/blob/main/LICENSE"
  - "https://github.com/ricardoleal/TimeMachineTrimmer/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/ricardoleal/TimeMachineTrimmer/main/TimeMachineTrimmer/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Ricardo Leal"
    license: "MIT; upstream app icon, trademarks retained"
---

Clear old Time Machine backups and snapshots from a full backup disk with TimeMachineTrimmer instead of running deletion commands by hand. The MIT-licensed utility uses SwiftUI and targets people managing storage on a Time Machine volume.

- Deletes old backups from any Time Machine volume to reclaim disk space
- Removes unwanted snapshots to free up disk space
- Does not yet support macOS 27 Golden Gate, where issues are known and a future update is planned
- Installs via a third-party Homebrew tap after you run `brew trust ricardoleal/tap/time-machine-trimmer`
- Compiles from source with Xcode 26 or newer on macOS 26 Tahoe

Although the recorded minimum is macOS 14.4, the developer tests only on macOS 26 Tahoe, and known macOS 27 issues are to be addressed in a future update. When building from source, change the Xcode signing team to your own, otherwise entitlements may not persist.

Release downloads are not signed with a paid Apple Developer ID certificate, so macOS may block the first launch. Right-click the app in Applications, choose Open, and confirm the prompt to start it.

---
name: "ZenTime"
summary: "Calm exam practice timer with a time budget per question, a soft chime when time runs out and a PDF report."
category: "Education"
tags:
  - timer
  - pdf
  - learning
repository: "https://github.com/PatpateePhangern/ZenTime"
website: "https://github.com/PatpateePhangern/ZenTime"
license: "MIT"
licenseUrl: "https://github.com/PatpateePhangern/ZenTime/blob/main/LICENSE"
download: "https://github.com/PatpateePhangern/ZenTime/releases"
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/PatpateePhangern/ZenTime"
  - "https://github.com/PatpateePhangern/ZenTime/blob/main/LICENSE"
  - "https://github.com/PatpateePhangern/ZenTime/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/PatpateePhangern/ZenTime/main/ZenTime/Assets.xcassets/AppIcon.appiconset/icon_512.png"
    credit: "Patpatee Phangern"
    license: "MIT; upstream app icon, trademarks retained"
---

Before starting a practice paper, enter the total time, question count, and marks per question in ZenTime so each question gets its own time budget.

- Track both the current question and the overall exam with live timers.
- Hear a soft ascending chime when time runs out.
- See over-time questions highlighted in the exported PDF report.
- Export a styled PDF report through the macOS save panel.

ZenTime is not signed with an Apple Developer ID and is not notarized, so macOS Gatekeeper blocks the first launch as from an unidentified developer. The build is ad-hoc signed with Hardened Runtime enabled. You can bypass the prompt once by right-clicking the app and choosing Open, clicking Open Anyway in Privacy & Security, or clearing quarantine with `xattr -cr /Applications/ZenTime.app`.

It requires macOS 13 or later and uses SwiftUI, AppKit, AVFoundation, and CoreGraphics with no third-party dependencies. The source is MIT-licensed and builds with Xcode if you prefer not to use the prebuilt download.

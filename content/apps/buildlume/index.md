---
name: "Buildlume"
summary: "Builds Xcode projects into IPA, DMG or ZIP files, on demand or on a schedule, and installs them on an iPhone."
category: "Developer tools"
tags:
  - xcode
  - ios
  - code-signing
  - git
  - automation
repository: "https://github.com/YamBN/Buildlume"
website: "https://yambn.github.io/Buildlume/"
license: "MIT"
licenseUrl: "https://github.com/YamBN/Buildlume/blob/main/LICENSE"
download: "https://github.com/YamBN/Buildlume/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/YamBN/Buildlume"
  - "https://github.com/YamBN/Buildlume/blob/main/LICENSE"
  - "https://github.com/YamBN/Buildlume/releases/tag/v1.10.0"
  - "https://yambn.github.io/Buildlume/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/YamBN/Buildlume/blob/main/Buildlume/Buildlume/Resources/Assets.xcassets/AppIcon.appiconset/icon_1024.png
    credit: Buildlume contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Buildlume builds your Xcode projects and Swift packages without opening Xcode each time and puts the finished file where you want it. It was made for one situation in particular: getting an iOS app you wrote yourself onto an iPhone you own.

- Choose a project and a scheme, then export an IPA for iOS or a DMG or ZIP for the Mac.
- Output can go to a local folder, iCloud Drive, an external disk or a mounted network share.
- A build that is signed correctly can be installed on a connected iPhone.
- Builds can repeat on a schedule and wait in one queue with those started by hand.
- Signing teams, certificates and provisioning profiles are listed for inspection.
- Git commits, GitHub releases and a command-line tool for coding agents are included.

Apple's rules remain in force. With a free Personal Team, a profile expires after seven days, and a scheduled rebuild only helps you renew it in time. An IPA saved to iCloud Drive still needs SideStore, AltStore or a similar tool on the phone. For outside testers, TestFlight remains the right place, since Buildlume has no tester management.

Full Xcode must be installed, and the command-line part uses Python. Building a project runs its scripts, so open only code you trust.

Version 1.10.0 is a universal build for Apple silicon and Intel with macOS 13 or later. It is ad-hoc signed and not notarized, and the first launch has to be approved in Privacy & Security.

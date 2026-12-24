---
name: "GithubNotify"
summary: "Changes a menu bar icon's color when you have unread GitHub notifications."
category: "Developer tools"
tags:
  - github
  - notifications
  - menu-bar
  - developer-utilities
repository: "https://github.com/erik/github-notify"
website: "https://github.com/erik/github-notify"
license: "MIT"
licenseUrl: "https://github.com/erik/github-notify/blob/master/LICENSE"
download: "https://github.com/erik/github-notify/releases/latest"
macos: "10.10"
arch: both
notarized: false
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: "unmaintained"
maintenanceNote: "No release or commit since October 2017, as of 2026-11-06."
sources:
  - "https://github.com/erik/github-notify"
  - "https://github.com/erik/github-notify/blob/master/LICENSE"
  - "https://github.com/erik/github-notify/releases"
  - "https://raw.githubusercontent.com/erik/github-notify/master/README.md"
  - "https://raw.githubusercontent.com/erik/github-notify/master/GithubNotify/AppDelegate.swift"
  - "https://github.com/erik/github-notify/releases/tag/v0.1.3"
---

Leave github.com closed while you work and watch a single icon in your menu bar instead. GithubNotify changes that icon's color when you have unread GitHub notifications, then leaves everything else out of the way.

The prebuilt release is a zip archive that requires macOS 10.10 or later. macOS blocks the first launch because the app is not notarized; you can allow it in System Settings. It is an Intel build, which Apple silicon Macs run through Rosetta 2.

Building it yourself needs Carthage and Xcode. First register a GitHub OAuth application with permission to read notifications and set its callback URL to `github-notify://oauth`. Save the resulting client ID and secret in a `.secrets` file, which only source builds need. Then run `carthage update` and build with `xcodebuild` or `GithubNotify.xcodeproj`.

Both the last commit and the last release date from October 2017, so the project has seen no updates in years. You can review or fork the code under the MIT license.

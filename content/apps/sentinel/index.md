---
name: "Sentinel"
summary: "A small app for Gatekeeper chores: toggle it, clear the quarantine flag from apps, or re-sign them ad hoc."
category: "Utilities"
tags:
  - security
  - code-signing
  - drag-and-drop
  - finder
repository: https://github.com/alienator88/Sentinel
website: https://itsalin.com/appInfo/?id=sentinel
license: "Apache-2.0 WITH Commons-Clause"
sourceAvailability: source-available
licenseNotes: "Sentinel's license combines Apache 2.0 with the Commons Clause, which withholds the right to sell the software, including hosting or support services whose value comes substantially from it. That restriction makes it source available rather than open source."
licenseUrl: https://github.com/alienator88/Sentinel/blob/main/LICENSE.md
download: https://github.com/alienator88/Sentinel/releases
macos: "13"
arch: both
freeDownload: true
homebrew: "alienator88-sentinel"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/alienator88/Sentinel
  - https://github.com/alienator88/Sentinel/blob/main/LICENSE.md
  - https://github.com/alienator88/Sentinel/releases/tag/3.1.4
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/alienator88/Sentinel/main/Sentinel%20Resources/sentinel_new/Icons/icon_256x256.png
    credit: "alienator88 and Sentinel contributors"
    license: "Apache 2.0 with Commons Clause; trademarks retained"
---

Drop an app onto Sentinel's window or Dock icon to remove its macOS quarantine flag, with an option to open it afterward. The same drop zone can replace an app's certificate with an ad-hoc self-signature. A Finder extension adds unquarantine to the right-click menu, and the main window toggles Gatekeeper.

Development is on hold indefinitely. Active work stopped at the end of 2025 after the developer changed jobs and lost access to a Mac for personal development. Issue replies, pull request reviews, and new releases are paused. Keep that in mind for a tool that weakens macOS security checks.

It requires macOS 13.0 or later; earlier versions lack the needed Swift and SwiftUI APIs. Separate Intel and Apple silicon zips are published on GitHub Releases, and you can also install it with Homebrew. Move the app into /Applications to avoid permission errors.

A custom auto-updater pulls release notes and binaries from GitHub Releases. Sentinel uses Apache 2.0 with the Commons Clause, so you can modify or share the code, but you may not monetize it or any modified version.

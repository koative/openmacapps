---
name: "App Uninstaller"
summary: "Removes a dropped app along with its caches, preferences and other leftover files after you review the list."
category: "Utilities"
tags:
  - uninstaller
  - cleanup
  - storage
  - files
alternativeTo:
  - appcleaner
repository: "https://github.com/kamjin3086/AppUninstaller"
website: "https://github.com/kamjin3086/AppUninstaller"
license: "MIT"
licenseUrl: "https://github.com/kamjin3086/AppUninstaller/blob/main/LICENSE"
download: "https://github.com/kamjin3086/AppUninstaller/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/kamjin3086/AppUninstaller"
  - "https://github.com/kamjin3086/AppUninstaller/blob/main/LICENSE"
  - "https://github.com/kamjin3086/AppUninstaller/releases"
  - "https://github.com/kamjin3086/AppUninstaller/releases/tag/v1.0.2"
  - "https://freemacsoft.net/appcleaner/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/kamjin3086/AppUninstaller/main/AppIcon.icns"
    credit: "App Uninstaller contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Drop an app onto the App Uninstaller window and it gathers the files that belong to it, ready to remove together. You read through the list, click Uninstall and confirm. Nothing is deleted before that.

The search covers the places where Mac apps usually leave data:

- Application Support, Preferences and Caches
- Logs and Saved Application State
- Containers, HTTPStorages and WebKit data
- The system-wide Application Support and Preferences folders in /Library

Matches come from the app's name, ignoring case, and from its bundle identifier. Check the list with care when an app has a short or common name, because a name match can reach further than you expect. An administrator password is requested only for protected files.

AppCleaner works the same way, with an app dropped onto its window. App Uninstaller differs mainly in that its Swift source is published under the MIT license, so you can read exactly which folders it searches.

The current release is built for Apple silicon and needs macOS 13 or later. It is not signed with an Apple developer certificate, so right-click the app and choose Open the first time. The developer says it stays outside the Mac App Store because the sandbox would block the access it needs.

---
name: "TaskNxt"
summary: "Sorts tasks into Now, Nxt, and Ltr lanes inside a menu bar popover, with up to four tabs and local storage."
category: "Productivity"
tags:
  - tasks
  - task-manager
  - menu-bar
alternativeTo:
  - things-3
repository: "https://github.com/thamaraiselvam/TaskNxt"
website: "https://thamaraiselvam.github.io/TaskNxt/"
license: "MIT"
licenseUrl: "https://github.com/thamaraiselvam/TaskNxt/blob/main/LICENSE"
download: "https://github.com/thamaraiselvam/TaskNxt/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/thamaraiselvam/TaskNxt"
  - "https://github.com/thamaraiselvam/TaskNxt/blob/main/LICENSE"
  - "https://github.com/thamaraiselvam/TaskNxt/releases/latest"
  - "https://thamaraiselvam.github.io/TaskNxt/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/thamaraiselvam/TaskNxt/main/app/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Thamaraiselvam"
    license: "MIT; upstream app icon, trademarks retained"
---

Press the global hotkey (Control+Q by default, configurable) from any app to open a menu bar popover and sort tasks into three fixed lanes: Now, Nxt, and Ltr. You drag items within or across lanes, click task text to edit in place, and check items off when done. Compared with Things 3, TaskNxt keeps all lists in one popover with no separate window or Dock icon.

Divide work into up to four named tabs and manage them from a standalone Settings window. The menu bar icon shows a live badge with the active tab's incomplete task count.

- Completed tasks show a countdown badge and clear after a set retention period, defaulting to 2 days.
- An optional archive moves purged tasks into a restorable list grouped by completion date.
- Appearance follows your system light or dark mode, and launch at login is built in.
- Install with Homebrew, or build from source, which needs Xcode 15+ or a Swift 5.9+ toolchain.

TaskNxt requires macOS 13 or later. It makes no network calls and uses no accounts or analytics; the developer says all tabs, tasks, settings, and archives stay on your Mac. Builds are ad-hoc signed and not notarized, so Gatekeeper blocks the first launch until you right-click the app and choose Open, or clear the quarantine attribute in Terminal.

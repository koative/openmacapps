---
name: "TaskNxt"
summary: "Menu bar to-do app that sorts each tab's tasks into Now, Nxt and Ltr lanes, with a global hotkey and local storage."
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
verified: "2026-11-06"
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

TaskNxt lives in the menu bar as a popover. Each tab has three fixed lanes, Now, Nxt and Ltr, and you drag tasks between them to triage. Completed tasks are purged after a set period or moved to an optional archive. Up to four tabs, a global hotkey and a badge with the active tab's open-task count are included. Things 3 spreads work over projects and areas in a full window; TaskNxt keeps to these short lists. It suits people who want a quick daily list without an account or a separate window.

It requires macOS 13 or later on Intel or Apple silicon; the release is a universal build. The app is ad-hoc signed and not notarized, so the first launch needs the right-click and Open step that the README describes. The project website describes an optional Google Tasks sync that the README does not mention.

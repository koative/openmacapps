---
name: "Memo"
summary: "A menu bar to-do list with priorities, due dates, drag-to-reorder and an optional sound when you finish a task."
category: "Productivity"
tags:
  - menu-bar
  - tasks
  - native
repository: "https://github.com/LaluIman/Memo"
website: "https://github.com/LaluIman/Memo"
license: "MIT"
licenseUrl: "https://github.com/LaluIman/Memo/blob/main/LICENSE"
download: "https://github.com/LaluIman/Memo/releases/latest"
macos: "27"
arch: apple-silicon
notarized: false
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/LaluIman/Memo"
  - "https://github.com/LaluIman/Memo/blob/main/LICENSE"
  - "https://github.com/LaluIman/Memo/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/LaluIman/Memo/main/Memo%20Todo%20App/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Lalu Iman Abdullah"
    license: "MIT; upstream app icon, trademarks retained"
---

Click the menu bar icon to capture, sort, and check off tasks without keeping a window or Dock icon open.

- Add tasks with Enter, rename them inline, drag to reorder, and undo accidental deletes with Command-Z.
- Assign Low, Medium, High, or Critical priorities with color indicators and set a default priority for new items.
- Tasks group automatically into Overdue, Today, Upcoming, and No Due Date; a quick date picker sets due dates, and overdue tasks turn red.
- Keep finished tasks in place, move them to the bottom, or hide them immediately, with an optional completion sound.
- Customize the menu bar icon style, add a completed/total counter, and enable Launch at Startup.

Memo requires macOS 27 or later on Apple Silicon. Because the app is not notarized, macOS Gatekeeper blocks the first launch; you allow it once in System Settings under Privacy & Security with Open Anyway. Building from source requires Xcode 26 or later and a free Apple ID, which avoids the warning. Tasks and preferences stay stored locally, and future updates install automatically through Sparkle.

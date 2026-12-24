---
name: "WeekNumber"
summary: "Menu bar item that shows the current week number, with label styles, a two-digit option and ISO week numbering."
category: "Productivity"
tags:
  - menu-bar
  - calendar
  - minimal
repository: "https://github.com/BaldrianSector/week-number"
website: "https://github.com/BaldrianSector/week-number"
license: "MIT"
licenseUrl: "https://github.com/BaldrianSector/week-number/blob/main/LICENSE"
download: "https://github.com/BaldrianSector/week-number/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/BaldrianSector/week-number"
  - "https://github.com/BaldrianSector/week-number/blob/main/LICENSE"
  - "https://github.com/BaldrianSector/week-number/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/BaldrianSector/week-number/main/WeekNumberMenuBarApp/Assets.xcassets/AppIcon.appiconset/Calendar_Icon-iOS-Dark-1024x1024%401x.png"
    credit: "Baldrian Sector"
    license: "MIT; upstream app icon, trademarks retained"
---

Keep the current week number visible in your menu bar so you can check it without opening a calendar. Choose a label style such as a bare number, `W#`, `Week #`, `WEEK #`, `ISO`, or `x/y`. You can also pad single-digit weeks with a leading zero like `04`. Turning on ISO-8601 week rules starts each week on Monday and can change the week-year near New Year.

WeekNumber needs an Apple silicon Mac with macOS 13 or later. It does not start by itself. To launch it at startup, add `WeekNumber.app` by hand under System Settings, General, Login Items, then click the plus button under Open at Login.

If macOS blocks the first launch, go to System Settings, Privacy & Security, scroll to the WeekNumber warning, and click Open Anyway. Click Open Anyway again in the confirmation dialog to run it.

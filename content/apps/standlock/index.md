---
name: "StandLock"
summary: "A menu bar break timer that covers your screens until you stand up, with gentle, firm and strict schedules."
category: "Productivity"
tags:
  - breaks
  - reminders
  - wellbeing
  - menu-bar
repository: https://github.com/yagizdo/standlock
website: https://standlock.app
license: "MIT"
licenseUrl: https://github.com/yagizdo/standlock/blob/main/LICENSE
download: https://github.com/yagizdo/standlock/releases
macos: "13"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/yagizdo/standlock
  - https://github.com/yagizdo/standlock/blob/main/LICENSE
  - https://github.com/yagizdo/standlock/releases
  - https://standlock.app
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/yagizdo/standlock/main/StandLock/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Yilmaz Yagiz Dokumaci and StandLock contributors"
    license: "MIT repository asset; trademarks retained"
---

StandLock sits in your menu bar and covers your screens at break time until you stand up. Schedules pick one of three levels: Gentle lets you skip with a click, Firm requires waiting and typing a phrase, and Strict blocks your keyboard and mouse. In Strict mode, hold Ctrl+Option+Command to exit the break early. Optional escalation makes each skipped break harder until you complete one.

Breaks pause for meetings, screen recordings, screen sharing, and calendar events. If you were already away from your desk, the break counts as done. If you walk away during a break and miss its end, the next countdown can wait until you return. The app handles alternating intervals such as sitting and standing, Pomodoro rounds, and 20-second eye breaks.

- Templates cover 20-20-20, Pomodoro, and 52/17 schedules, with per-day hours and daily skip limits.
- Statistics show completions, skips, streaks, a day timeline, weekly comparisons, and a year heatmap.
- Break sounds can play on built-in Mac speakers while you wear headphones, and media pauses during breaks.
- Opt-in local status output writes a state file for external scripts.

StandLock requires macOS 13 or later, is MIT licensed, and offers English, Turkish, and Simplified Chinese. It requests Accessibility, Input Monitoring, and Calendar permissions only when needed; revoking them falls back Strict schedules to Firm. There is no account and no analytics. Sparkle update checks are off by default, and diagnostic reports never leave your Mac.

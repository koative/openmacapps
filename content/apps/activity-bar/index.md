---
name: "Activity Bar"
summary: "Menu bar counter for keystrokes, clicks, scrolling and talk time, plus time spent in AI coding tools, kept on your Mac."
category: "Productivity"
tags:
  - menu-bar
  - monitoring
  - coding-agents
  - keyboard
repository: "https://github.com/SuveenE/activity-bar"
website: "https://github.com/SuveenE/activity-bar"
license: "MIT"
licenseUrl: "https://github.com/SuveenE/activity-bar/blob/main/LICENSE"
download: "https://github.com/SuveenE/activity-bar/releases"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/SuveenE/activity-bar"
  - "https://github.com/SuveenE/activity-bar/blob/main/LICENSE"
  - "https://github.com/SuveenE/activity-bar/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/SuveenE/activity-bar/main/MacInputStats/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Suveen Ellawela"
    license: "MIT; upstream app icon, trademarks retained"
---

Open the menu bar panel to check how many keystrokes, clicks, scrolls, and minutes of talk time you logged today. Activity Bar breaks those totals down by app alongside screen time, and it tracks talk time by monitoring microphone activity through CoreAudio. You can group apps into categories for combined screen time totals, and you can toggle which sections appear on the main panel.

For longer trends, the range picker switches between 1-day, 7-day, 14-day, and 30-day charts. Daily persistence keeps a rolling 7-day history. An All Time panel rolls up aggregated totals, top apps, category breakdowns, and total time spent in AI coding tools.

Activity Bar also tracks how long Claude Code, Cursor, and Codex spend working on your machine. During installation, it registers hooks for those three tools. When they emit events such as prompts, tool use, or session start and end, the hook scripts send JSON payloads over a local Unix socket. Activity Bar parses those events to calculate execution time and tool call counts, and also tracks words sent for Claude Code and Cursor.

You need macOS 14 or later on either Apple silicon or Intel, and you must grant Input Monitoring permission on first launch. The developer says no telemetry or usage data leaves your Mac. All stats are computed locally and saved in `UserDefaults` at `~/Library/Preferences/com.suveene.MacInputStats.plist`. Releases are signed with a Developer ID and notarized.

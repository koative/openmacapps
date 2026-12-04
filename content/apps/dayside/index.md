---
name: "Dayside"
summary: "Shows world clocks in the menu bar, each painted in the current colour of its sky, and finds meeting times across zones."
category: "Productivity"
tags:
  - menu-bar
  - calendar
  - productivity
repository: "https://github.com/ninondev/Dayside"
website: "https://github.com/ninondev/Dayside"
license: "GPL-3.0"
licenseUrl: "https://github.com/ninondev/Dayside/blob/main/LICENSE"
download: "https://github.com/ninondev/Dayside/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ninondev/Dayside"
  - "https://github.com/ninondev/Dayside/blob/main/LICENSE"
  - "https://github.com/ninondev/Dayside/releases/tag/v1.0.1"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ninondev/Dayside/blob/main/Dayside/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png
    credit: Dayside contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Dayside puts a world clock in the menu bar. Click it and a panel shows a map with the half of the Earth the sun lights now, then a row for each place you added. Every row is painted in the real colour of that sky, dark at night, rose at dawn and amber at dusk, so you can see who is asleep.

Drag the map or a time slider and every clock and the day line move together. Double-clicking the map opens a larger Earth window that can go full screen.

- The menu bar shows one to six clocks, as place names, abbreviations or UTC offsets.
- City search works offline and understands local names, short forms such as NYC, and offsets.
- Paste a message or email and Dayside finds the dates, times and places in it, in 16 languages. Ambiguous times show both readings.
- A meeting planner finds hours that suit everyone, can rotate the bad slot for recurring meetings, and adds the result to your calendar.
- Further pages cover timers, daylight saving alerts, sun and moon times, market hours and travel.

It works from Shortcuts, Spotlight, the Services menu and an optional global shortcut. The time parsing runs in Rust on your Mac, and the release build has no network permission.

The interface comes in 16 languages, including English, Chinese, Japanese, Korean, German, Spanish and French. Version 1.0.1 ships as a notarized disk image for Apple silicon only and needs macOS 26 or later.

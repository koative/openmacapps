---
name: "Seawall"
summary: "Locks distracting websites, apps and games for a set time, with schedules and a deliberate wait before you can quit early."
category: "Productivity"
tags:
  - focus
  - productivity
  - menu-bar
repository: https://github.com/NikOneZ1/seawall
website: https://seawall.work
license: "GPL-3.0"
licenseUrl: https://github.com/NikOneZ1/seawall/blob/main/LICENSE
download: https://github.com/NikOneZ1/seawall/releases/latest
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: false
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/NikOneZ1/seawall", "https://github.com/NikOneZ1/seawall/blob/main/LICENSE", "https://github.com/NikOneZ1/seawall/blob/main/README.md", "https://github.com/NikOneZ1/seawall/blob/main/docs/licensing.md", "https://github.com/NikOneZ1/seawall/releases/tag/v1.0.1", "https://seawall.work"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/NikOneZ1/seawall/blob/main/Resources/AppIcon.icns
    credit: Seawall contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Seawall blocks the websites and apps that pull you away, for as long as you set. Pick a list in the menu bar, choose how long, and press and hold the lock button for a second; holding instead of clicking keeps a block from starting by accident.

Lists such as Work or Evening hold sites, apps and whole categories like Games, Social, Video, News and Shopping. A list can also flip to blocking the whole web except a few sites you keep open.

- A blocked tab in Safari, Chrome, Arc, Brave or Edge lands on a page that shows when the site opens again, and YouTube Shorts can be blocked while regular YouTube still plays.
- A blocked app or game is closed within a second, including any app macOS files as a game.
- Blocks stack, and a new one never shortens a block already running.
- Leaving early takes a 10 or 30 minute wait depending on the list's strictness, and a Locked block cannot be left at all.
- Schedules start a list on weekdays or at set hours, and a `seawall://` link lets a Focus mode or Shortcuts start one.

A watchdog reopens Seawall if it is quit during a block, and updates wait until a block ends. Seeing browser tabs needs automation permission for each browser; without it, a blocked browser is simply closed.

The signed release build needs a paid license key to start a block, though lists and schedules can be set up without one. Building the GPL source yourself needs no key. Version 1.0.1 needs macOS 14 or later on Apple silicon and is signed and notarized.

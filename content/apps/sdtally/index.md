---
name: "SDTally"
summary: "Measures what makes up System Data in macOS storage settings and explains each part, without deleting anything."
category: "Utilities"
tags:
  - storage
  - disk-usage
  - menu-bar
repository: "https://github.com/guiselig/sdtally"
website: "https://github.com/guiselig/sdtally"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/guiselig/sdtally/blob/main/LICENSE"
download: "https://github.com/guiselig/sdtally/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/guiselig/sdtally"
  - "https://github.com/guiselig/sdtally/blob/main/LICENSE"
  - "https://github.com/guiselig/sdtally/releases/tag/v1.2.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/guiselig/sdtally/releases/download/v1.2.0/SDTally-1.2.0.dmg
    credit: SDTally contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

SDTally takes the System Data figure from Storage settings and breaks it into the folders, snapshots, swap and volume overhead that actually fill it. Every number comes from a system call or Apple API. When something cannot be measured, the app says so and gives the reason instead of a guess.

The window has five sections. System Data shows the breakdown and what is still unexplained. Disk covers containers, volumes, purgeable space and local snapshots. Largest Folders ranks folders by allocated size and names the app that owns each one, and you can double-click to go deeper. History charts used space over time and points out what changed since the last measurement. Recommendations explains each large item, who owns it and whether macOS cleans it on its own.

SDTally never deletes or moves anything. Some recommendations offer a command to copy, but the app does not run it. An automatic mode keeps per-folder totals current without a password, while a full measurement runs as root and lists files of 100 MB or more. A menu bar icon can show free space, and alerts fire when the disk grows fast or free space runs low.

The measuring engine is a Rust command-line tool, bundled inside the app, that prints text or JSON. The interface is translated into 36 languages.

SDTally needs macOS 15 or later on an Apple silicon Mac, plus Full Disk Access. Version 1.2.0 is not notarized, so the first launch needs Open Anyway in Privacy & Security.

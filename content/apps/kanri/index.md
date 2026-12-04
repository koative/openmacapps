---
name: "Kanri"
summary: "Keeps Kanban boards of cards and columns on your Mac in one local file, with sub-tasks, tags, due dates and Trello import."
category: "Productivity"
tags:
  - kanban
  - tasks
  - local-first
  - offline
  - cross-platform
alternativeTo: ["trello"]
repository: "https://github.com/kanriapp/kanri"
website: "https://kanriapp.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/kanriapp/kanri/blob/main/LICENSE"
download: "https://github.com/kanriapp/kanri/releases/latest"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/kanriapp/kanri"
  - "https://github.com/kanriapp/kanri/blob/main/LICENSE"
  - "https://github.com/kanriapp/kanri/blob/main/README.md"
  - "https://github.com/kanriapp/kanri/releases/tag/app-v0.8.2"
  - "https://github.com/kanriapp/kanri/releases/tag/app-v0.8.0"
  - "https://kanriapp.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/kanriapp/kanri/releases/download/app-v0.8.2/kanri_0.8.2_aarch64.dmg
    credit: Kanri contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Kanri keeps Kanban boards on your Mac. You add columns, fill them with cards and drag each card to the next column as the work moves along. A card holds a rich-text description, sub-tasks, tags and a due date, which can show as a countdown and be marked done.

- Boards take a custom theme or a background image.
- Pinned boards sit in the sidebar, each with an emoji or a letter as its icon.
- Keyboard shortcuts move around a board, and right-clicking a card opens quick actions such as duplicating it.
- Import reads boards from Trello and from GitHub Projects, and export saves one board or all of them as a backup.

Trello keeps boards in the cloud and shares them with a team. Kanri has no account and no sync. Every board lives in one JSON file on the Mac, and the developer says cloud sync will never be built in, so moving boards to another computer means copying that file or using a tool such as Syncthing. The Trello import is basic.

Version 0.8.2 needs macOS 10.13 or later, with separate downloads for Apple silicon and Intel. The builds are not signed with a Developer ID or notarized, so macOS refuses the first launch until you clear the quarantine flag with the `xattr -cr` command in the README. Kanri is built with Tauri and Nuxt and also runs on Windows and Linux.

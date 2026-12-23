---
name: "Sseuksak"
summary: "Scans for junk on a schedule, shows a dot when cleaning is due and moves everything to the Trash."
category: "Utilities"
tags:
  - "disk-cleaner"
  - "cleanup"
  - "menu-bar"
  - "uninstaller"
  - "disk-usage"
alternativeTo:
  - "cleanmymac"
repository: "https://github.com/taeStyle/Sseuksak"
website: "https://itchworks.net/en/sseuksak"
license: "MIT"
licenseUrl: "https://github.com/taeStyle/Sseuksak/blob/main/LICENSE"
download: "https://github.com/taeStyle/Sseuksak/releases/latest"
freeDownload: true
macos: "14"
arch: "apple-silicon"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/taeStyle/Sseuksak"
  - "https://github.com/taeStyle/Sseuksak/releases/tag/v1.1"
  - "https://itchworks.net/en/sseuksak"
  - "https://github.com/taeStyle/Sseuksak/blob/main/README.md"
  - "https://github.com/taeStyle/Sseuksak/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/taeStyle/Sseuksak/releases/download/v1.1/Sseuksak-1.1.dmg", "credit": "Sseuksak contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Choose a day and time, and Sseuksak scans your Mac quietly in the background. When enough junk has built up or free space drops below 10 percent, an amber dot appears on its menu bar icon. You look at the list and decide.

Items it considers safe are already ticked: app caches, old logs, Xcode build data, npm and Homebrew caches and installers in Downloads. It also finds old iPhone backups and Messages attachments, so read that part before you agree. Personal files are never ticked for you.

- Large files you have not opened in a year are listed separately.
- The uninstaller gathers an app's leftover settings and caches.
- Duplicates are grouped, and one copy is always kept.
- A disk map shows which folders fill your home directory.

Everything goes to the Trash, so a mistake can be undone until you empty it. That also means space is only freed at that point. System folders are left alone.

CleanMyMac adds malware scanning and maintenance tools. Sseuksak leaves those out on purpose and concentrates on files.

Full Disk Access is needed to see the Trash, iPhone backups and app containers; the other scans work without it. The name is the Korean sound of a quick sweep, and the documentation is in English and Korean.

The app needs an Apple silicon Mac with macOS 14 or later. It is self-signed and not notarized, so macOS may block it until you choose Open Anyway in Privacy & Security. Later versions install from inside the app.

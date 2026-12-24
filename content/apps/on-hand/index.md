---
name: "On Hand"
summary: "Clipboard manager that keeps a searchable history, including text read from screenshots, on your Mac."
category: "Productivity"
tags:
  - clipboard
  - ocr
  - privacy
  - search
alternativeTo:
  - paste
repository: "https://github.com/coreyhaines31/onhand"
website: "https://onhandformac.com"
license: "MIT"
licenseUrl: "https://github.com/coreyhaines31/onhand/blob/cf/development/LICENSE"
download: "https://github.com/coreyhaines31/onhand/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/coreyhaines31/onhand"
  - "https://github.com/coreyhaines31/onhand/blob/cf/development/LICENSE"
  - "https://github.com/coreyhaines31/onhand/releases/latest"
  - "https://onhandformac.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/coreyhaines31/onhand/cf/development/Resources/OnHand.icns"
    credit: "Corey Haines"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Command-Shift-Space from any app to search past copies of text, links, and images, including text read from screenshots.

On Hand serves as an open-source alternative to Paste on macOS 14 Sonoma or later, for Apple silicon and Intel Macs. It only starts saving copies after you opt in during setup, and the bundled onhand command lets scripts or AI agents search history from Terminal. Releases are signed with a Developer ID and notarized.

- Pin reusable clips into boards like Snippets or Addresses so they never expire.
- Extract text from screenshots on your Mac with Apple's Vision framework.
- Turn on Sent messages to save what you send in chosen apps like Slack or Messages, needing Accessibility access, and recall it with Control-Option-Up.
- Skip concealed items, common password managers, card numbers, US Social Security numbers, and secret keys; detected secrets copied as text clear from the clipboard after 90 seconds by default.

All history stays in a local database excluded from Time Machine backups, with no account, sync, or analytics. Unpinned clips expire after 7 days by default (1, 30, or 90 are options) and history caps at 500 clips or 50 MB. Text over 1 MB and images over 10 MB are skipped. Secret checks cannot catch every private detail, so press Control-Option-Command-Delete to forget the last copy. Anything an AI agent reads with onhand goes to its provider.

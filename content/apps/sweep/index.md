---
name: "Sweep"
summary: "Finds caches, logs, developer leftovers, AI tool data and large files, then moves only what you tick to the Trash."
category: "Utilities"
tags:
  - "disk-cleaner"
  - "cleanup"
  - "disk-usage"
  - "storage"
  - "uninstaller"
alternativeTo:
  - "cleanmymac"
  - "daisydisk"
repository: "https://github.com/amlun/sweep"
website: "https://sweep.amlun.com"
license: "MIT"
licenseUrl: "https://github.com/amlun/sweep/blob/main/LICENSE"
download: "https://github.com/amlun/sweep/releases/latest"
freeDownload: true
macos: "12"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/amlun/sweep"
  - "https://sweep.amlun.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/amlun/sweep/releases/download/v0.7.0/Sweep-darwin-arm64.dmg
    credit: amlun
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Sweep scans your Mac for files that can go and shows them as a list with the path, size and reason for each. Nothing is ticked at first. Choose the items, confirm, and they move to the Trash, where Finder can still put them back.

The scan covers more than app caches and logs:

- Xcode build products, developer tool caches and the caches of editors such as VS Code, Cursor and Windsurf.
- Data from Codex, Claude Code, Gemini CLI and Ollama, split into sessions, models and files that can be rebuilt.
- Old installers in Downloads and on the Desktop.
- Large files, files untouched for months, and duplicates matched by content.

A treemap next to a folder list shows where the space went, much like DaisyDisk's rings. The Apps page removes an app along with the files that belong to its bundle ID, and other pages show login agents, the Trash and current CPU, memory and disk load.

Files changed in the last seven days are kept unless you alter that limit, and folders on the protection list are never touched. Just before moving anything, Sweep checks again for changes and running processes. CleanMyMac also scans for malware, which Sweep does not do. It has no scheduled scans and leaves browser history alone.

Without Full Disk Access some places are skipped, and the app says which. Separate notarized builds for Apple silicon and Intel need macOS 12 or later. The interface is in English and Chinese. An update check at launch can be turned off in Settings.

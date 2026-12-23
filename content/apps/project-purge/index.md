---
name: "Project Purge"
summary: "Finds build folders, package caches and Xcode data that fill a developer disk and moves the ones you pick to the Trash."
category: "Developer tools"
tags:
  - "disk-cleaner"
  - "cleanup"
  - "developer-utilities"
  - "xcode"
  - "storage"
repository: "https://github.com/Davin-X/project-purge"
website: "https://davin-x.github.io/project-purge/"
license: "MIT"
licenseUrl: "https://github.com/Davin-X/project-purge/blob/main/LICENSE"
download: "https://github.com/Davin-X/project-purge/releases/latest"
freeDownload: true
macos: "13"
arch: "both"
notarized: false
homebrew: "davin-x/tap/project-purge"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Davin-X/project-purge"
  - "https://davin-x.github.io/project-purge/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Davin-X/project-purge/releases/download/v0.4.0/ProjectPurge.dmg
    credit: Davin-X
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Project Purge scans your code folders and shows what could be rebuilt or downloaded again: `node_modules`, `Pods`, `target`, virtual environments, package manager caches and Xcode's DerivedData. Findings are grouped by repository with an estimated size and the date you last worked there. Tick what you want gone and it moves to the Trash.

Scanning changes nothing in those folders. Before a cleanup, the app scans again and leaves out anything that holds tracked files or a nested repository. DerivedData can only be moved while Xcode is closed.

- Select Recommended picks dependencies from projects with no activity for 90 days, along with old editor extensions.
- Any folder can be protected, in the app or with an empty `.projectpurgeignore` file.
- Cleanup History restores items as long as they are still in the Trash.
- Storage Trends compares scans over a week and a month.

Some things are shown for review only and cannot be moved from here. These include simulators, Xcode archives, Docker and OrbStack data, Ollama models and agent worktrees. All sizes are estimates, and a build tool can use a folder without the app noticing, so close your editors first.

A `project-purge` command does the same scan in Terminal. The app checks GitHub once a day for a new version and links to the download, but never installs it.

It runs on Apple silicon and Intel with macOS 13 or later. The build is ad-hoc signed and not notarized: macOS blocks it until you choose Open Anyway in Privacy & Security, and may call it damaged until the quarantine flag is removed in Terminal.

---
name: "Peel"
summary: "An uninstaller that removes apps with their leftover files, explains why each file matched, and adds cleanup tools."
category: "Utilities"
tags:
  - uninstaller
  - cleanup
  - storage
  - disk-cleaner
  - maintenance
alternativeTo:
  - appcleaner
  - cleanmymac
  - revo-uninstaller
repository: https://github.com/TuguiDragos/Peel
website: https://peel.tuguidragos.com
license: "GPL-3.0-or-later"
licenseUrl: https://github.com/TuguiDragos/Peel/blob/main/LICENSE
download: https://github.com/TuguiDragos/Peel/releases
macos: "26"
arch: both
notarized: true
homebrew: "peel"
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/TuguiDragos/Peel
  - https://github.com/TuguiDragos/Peel/blob/main/LICENSE
  - https://github.com/TuguiDragos/Peel/releases
  - https://github.com/TuguiDragos/Peel/blob/main/GUIDE.md
  - https://github.com/TuguiDragos/Peel/blob/main/PRIVACY.md
  - https://github.com/TuguiDragos/Peel/blob/main/SAFETY.md
  - https://freemacsoft.net/appcleaner/
  - https://formulae.brew.sh/cask/peel
assets:
  - path: ./assets/icon.png
    source: https://github.com/TuguiDragos/Peel/blob/main/Logo/Peel.png
    credit: "Țugui Dragoș"
    license: "GPL-3.0-or-later; upstream project asset, trademarks retained"
---

Pick an app in Peel and it lists the caches, preferences, containers, launch agents and support files that belong to it, with the reason for each match and how sure it is. What you select moves to the Trash along with the app, and History can put it back. It also finds files left by apps you deleted earlier.

Other tools in the same window cover related chores:

- Disk space taken by developer caches, build folders, duplicates and old installers.
- Background items, extensions, plug-ins and software that still needs Rosetta.
- Switches for hidden macOS settings, and Terminal themes and prompt setup.
- A `peel` command for listing, uninstalling and restoring from the shell.

AppCleaner handles uninstalling when you drop an app onto its window. Peel adds an explanation beside every file and a record you can restore from. It refuses to move keychains, iCloud Drive, photo libraries and Mail, among other protected places. A few actions, such as Homebrew cleanups, cannot be undone, and Peel asks first.

Peel needs macOS 26 or later on Apple silicon or a supported Intel Mac. It is signed, notarized and available through `brew install --cask peel`. The developer says it sends no analytics, and on its own goes online only to check for updates, which you can turn off.

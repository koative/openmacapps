---
name: "Startup Folder"
summary: "Opens every app, script, Shortcut and link you place in a Startup folder each time you log in."
category: "Utilities"
tags:
  - app-launching
  - automation
  - scripting
repository: https://github.com/FuzzyIdeas/StartupFolder
website: https://lowtechguys.com/startupfolder
license: "GPL-3.0"
licenseUrl: https://github.com/FuzzyIdeas/StartupFolder/blob/main/LICENSE
download: https://github.com/FuzzyIdeas/StartupFolder/releases/latest
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: startupfolder
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/FuzzyIdeas/StartupFolder
  - https://github.com/FuzzyIdeas/StartupFolder/blob/main/LICENSE
  - https://github.com/FuzzyIdeas/StartupFolder/releases/tag/v1.2.1
  - https://lowtechguys.com/startupfolder
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/FuzzyIdeas/StartupFolder/releases/download/v1.2.1/StartupFolder-1.2.1.dmg
    credit: Startup Folder contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Startup Folder gives your home directory a folder named Startup and runs whatever is inside it at login. To add something, drop it in. To stop it from starting, take it out again.

- Apps go in as aliases, which you make by dragging with Command and Option held down.
- Scripts can be saved straight into the folder.
- A Shortcut needs only an empty file with its name and the extension .shortcut.
- Web links can be dragged over from the browser's address bar.

If you would rather not handle files, the app has a window where you choose apps, pick Shortcuts and write scripts from a list.

It also does a few things that Login Items in System Settings cannot. An app can start hidden, and the ones that insist on showing a window are hidden anyway. Apps and scripts that crash can be relaunched, and a check for crash loops gives up on those that keep failing. Each script has its own log, with normal output and errors on separate buttons.

A background agent does the launching, so the app itself has to stay installed and allowed to run at login. Script logs are temporary files that macOS clears after a restart, which means older runs are not kept.

Version 1.2.1 is a universal build for Apple silicon and Intel on macOS 14 or later, signed and notarized.

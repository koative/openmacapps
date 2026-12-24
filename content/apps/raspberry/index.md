---
name: "Raspberry"
summary: "A Launchpad-style app grid with custom groups, search and keyboard navigation, aimed at macOS 26 where Launchpad is gone."
category: "Utilities"
tags:
  - launcher
  - app-launching
  - keyboard-shortcuts
alternativeTo:
  - launchpad
repository: https://github.com/Ryan-the-hito/Raspberry
website: https://github.com/Ryan-the-hito/Raspberry
license: "GPL-3.0"
licenseUrl: https://github.com/Ryan-the-hito/Raspberry/blob/main/LICENSE
download: https://github.com/Ryan-the-hito/Raspberry/releases/latest
macos: "15"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Ryan-the-hito/Raspberry
  - https://github.com/Ryan-the-hito/Raspberry/blob/main/LICENSE
  - https://github.com/Ryan-the-hito/Raspberry/releases/latest
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Ryan-the-hito/Raspberry/main/standard_version/Raspberry_desk.icns
    credit: "Ryan-the-hito"
    license: "GPL-3.0 repository asset; name and icon retained by Ryan-the-hito"
---

Click the Dock icon to spread your installed apps across a blurred copy of your wallpaper, then sort them into groups you control. Launchpad made you drag one icon onto another to form a group, while Raspberry also lets you organize apps from a right-click menu. You can also drag icons onto side lists or manage the whole grid from the keyboard. Filter apps by name, swap icons, flip pages, and rename or hide apps without deleting them. It indexes apps on first launch without relying on Spotlight and tracks additions and removals afterward.

Earlier versions split features between Free and Pro editions, but they are now merged into one download with backups, Launchpad import, aliases, and drag sorting included. To import existing Launchpad groups, run that step on macOS 15 before upgrading to macOS 26.

Raspberry makes automatic backups at most once a day when changes occur, can show the launcher across all Spaces, and exposes controls to local AI apps like Broccoli, Claude Desktop, or Cursor. Those tools cannot restore backups, clear groups, import from Launchpad, clear the icon cache, switch Spaces behavior, or change the language.

Groups, order, aliases, settings, and backups live on your Mac as plain files in Application Support. The local AI server binds only to 127.0.0.1 with a new password each start. Shortly after launch, Raspberry checks GitHub for updates.

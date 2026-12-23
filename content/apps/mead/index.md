---
name: "mead"
summary: "Manages Homebrew packages, apps, updates and services from a window and the menu bar."
category: "Developer tools"
tags:
  - homebrew
  - package-manager
  - updates
  - menu-bar
  - app-management
  - mcp
repository: "https://github.com/DaKiLloTh/mead"
website: "https://getmead.app"
license: "MIT"
licenseUrl: "https://github.com/DaKiLloTh/mead/blob/master/LICENSE"
download: "https://github.com/DaKiLloTh/mead/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: false
homebrew: dakilloth/mead/mead
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/DaKiLloTh/mead"
  - "https://github.com/DaKiLloTh/mead/blob/master/LICENSE"
  - "https://github.com/DaKiLloTh/mead/releases/tag/v2.11.0"
  - "https://getmead.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/DaKiLloTh/mead/releases/download/v2.11.0/mead-v2.11.0-macos-arm64.dmg
    credit: mead contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

mead runs Homebrew for you and shows the result in a window. Search for a package, install it with a button, and see everything on your Mac that has an update. A console at the bottom prints the output of each `brew` command and can stop it.

- Preview what an upgrade would change, or snooze one package for a day, a week or a month.
- Find apps in your Applications folder that Homebrew could take over, and adopt them.
- Start and stop background services and read their logs.
- Check installed formulae for known vulnerabilities.
- Repair packages with missing libraries, clean the cache and remove unused dependencies.
- Export your setup as a Brewfile and install from one.

Favorites, tags and notes help you remember why something is installed. A menu bar item counts waiting updates. It starts at login and stays after you close the window, unless you turn it off in Settings.

AI assistants can ask mead about your setup through a local MCP server. Each change they request needs your approval with Touch ID or a password.

Homebrew 7 or newer must already be installed. There are builds for Apple silicon and Intel. The app declares macOS 13 as its minimum, while the project's own Homebrew cask asks for macOS 14.

The builds are not signed with a developer certificate or notarized. Installing through the cask removes the quarantine mark, so macOS skips its check. With the disk image you have to allow the first launch yourself.

---
name: "Freshen"
summary: "Finds newer versions of the apps on your Mac, installs them and can roll back an update that went wrong."
category: "Utilities"
tags:
  - updates
  - app-management
  - homebrew
  - uninstaller
  - security
  - mcp
repository: "https://github.com/depthsky2016/freshen"
website: "https://freshen.gatheon.com"
license: "MIT"
licenseUrl: "https://github.com/depthsky2016/freshen/blob/main/LICENSE"
download: "https://github.com/depthsky2016/freshen/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/depthsky2016/freshen"
  - "https://github.com/depthsky2016/freshen/blob/main/LICENSE"
  - "https://github.com/depthsky2016/freshen/releases/tag/v0.9.0"
  - "https://freshen.gatheon.com"
  - "https://github.com/depthsky2016/freshen/blob/main/TRADEMARK.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/depthsky2016/freshen/blob/main/App/Resources/AppIcon-1024.png
    credit: Gatheon
    license: Trademark of Gatheon; not covered by the MIT code license
icon: ./assets/icon.png
---

Freshen scans your Applications folder, shows which apps have a newer version, and installs the updates you pick. It keeps the old version and a backup of the app's data, so an update that misbehaves can be rolled back within three days.

To find new versions it asks each app's own update feed, the Homebrew catalog, GitHub and the App Store. Each request names one app and never your full list. Before installing, it compares the download's checksum and the developer signature. If the signature belongs to someone else, it stops and asks you.

Three more sections go beyond updating:

- Uninstall moves an app with its settings and caches into a backup that can be restored for three days.
- Permissions lists which apps can record the screen, control the Mac or read all files, and lets you withdraw that access.
- Picks offers 200 hand-checked apps and 1,500 popular ones from Homebrew.

Permissions needs Full Disk Access. Replacing apps that an administrator installed asks for your password each time, unless you approve a background helper once in System Settings.

The official download sends anonymous usage statistics by default, and a switch in Settings turns them off. A build you make from the source has no statistics and no automatic updates.

A command-line tool, `upk`, comes inside the app and can act as an MCP server for AI assistants. Version 0.9.0 is an Apple silicon build, notarized by Apple, for macOS 14 or later. The name and icon are reserved by the developer, Gatheon.

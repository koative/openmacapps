---
name: "Rift"
summary: "Tiles windows automatically in five layouts, with virtual workspaces, animations and trackpad gestures."
category: "Productivity"
tags:
  - "tiling"
  - "window-manager"
  - "window-management"
  - "workspaces"
  - "keyboard-shortcuts"
repository: "https://github.com/acsandmann/rift"
website: "https://rift.software"
license: "Apache-2.0"
licenseUrl: "https://github.com/acsandmann/rift/blob/main/LICENSE"
download: "https://github.com/acsandmann/rift/releases/latest"
freeDownload: true
arch: "both"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/acsandmann/rift"
  - "https://github.com/acsandmann/rift/releases/tag/v0.9.4"
  - "https://rift.software/quick-start/"
  - "https://rift.software/installation/"
  - "https://github.com/acsandmann/rift/blob/main/README.md"
  - "https://github.com/acsandmann/rift/blob/main/LICENSE"
assets: []
---

Press Option-Z on a desktop and Rift arranges its open windows into tiles, then rearranges them whenever one opens or closes. Option with H, J, K or L moves the focus between windows. Tiling stays off on each Space until you turn it on there.

Five layouts cover the usual habits: a tree of splits in the style of i3, binary space partitioning, a master window with a stack beside it, an accordion stack and scrolling columns. Windows can also float.

- Virtual workspaces hold groups of windows, and an overview lets you drag windows between them.
- Trackpad gestures switch workspaces and move or resize windows.
- Layouts can be saved and restored from the menu bar.
- A Settings window and a text file control the same options, and edits to the file apply as you save.
- Other programs, such as a custom bar, can follow Rift's state.

Rift does not need System Integrity Protection turned off. It does rely on private macOS interfaces, so a system update can break it. "Displays have separate Spaces" must be on in System Settings, and Accessibility access is required because Rift moves other apps' windows.

Setup involves Terminal. The recommended route is `brew install acsandmann/tap/rift`, a formula that builds on two commands to install and start a background service. The release page also carries an archive with Rift.app, a command-line companion and the default configuration. That build is universal, self-signed and not notarized, so macOS blocks it at first when it is downloaded with a browser.

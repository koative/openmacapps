---
name: "xHistory"
summary: "A menu bar shell history manager with search, syntax highlighting and quick pasting of past commands."
category: "Developer tools"
tags:
  - terminal
  - shell
  - history
  - menu-bar
repository: https://github.com/lihaoyun6/xHistory
website: https://lihaoyun6.github.io/xhistory/
license: "AGPL-3.0"
licenseUrl: https://github.com/lihaoyun6/xHistory/blob/main/LICENSE
download: https://github.com/lihaoyun6/xHistory/releases/latest
macos: "12"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/lihaoyun6/xHistory
  - https://github.com/lihaoyun6/xHistory/blob/main/LICENSE
  - https://github.com/lihaoyun6/xHistory/releases
  - https://lihaoyun6.github.io/xhistory/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/lihaoyun6/xHistory/main/xHistory/Assets.xcassets/AppIcon.appiconset/icon_256x256@2x.png
    credit: "lihaoyun6"
    license: "AGPL-3.0 repository asset"
---

Recall earlier terminal commands by opening xHistory from the menu bar, a shortcut, or the command line. It reads history from different shells automatically without changing your terminal settings, and you can hide the menu bar icon. Commands display with syntax highlighting, and you can search with regular expressions, pin entries, use Magic Slice, or archive them to the cloud.

Auto Fill simulates keyboard input to insert a command into your terminal, so it requires Accessibility permission. After your first launch, executed commands will not appear until you open a new shell session.

xHistory requires macOS 12 or later and installs from GitHub Releases or via Homebrew with `lihaoyun6/tap/xhistory`. Its release notes state that the developer certificate was refreshed and a Magic Slice search bug was fixed. The source code is released under AGPL-3.0, with the latest push in June 2025.

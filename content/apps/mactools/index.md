---
name: "MacTools"
summary: "A plugin-based menu bar toolkit with custom panels for system status, quick controls and small everyday utilities."
category: "Utilities"
tags:
  - menu-bar
  - system-monitoring
  - widgets
  - plugins
  - customization
repository: https://github.com/mactools-app/MacTools
website: https://mactools.ggbond.app
license: "GPL-3.0-only"
licenseUrl: https://github.com/mactools-app/MacTools/blob/main/LICENSE
download: https://github.com/mactools-app/MacTools/releases
macos: "14"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/mactools-app/MacTools
  - https://github.com/mactools-app/MacTools/blob/main/LICENSE
  - https://github.com/mactools-app/MacTools/blob/main/LICENSING.md
  - https://github.com/mactools-app/MacTools/releases
  - https://formulae.brew.sh/cask/mactools
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/mactools-app/MacTools/main/Sources/Resources/AppIcon.icns
    credit: "MacTools contributors"
    license: "GPL-3.0-only repository asset; the MacTools name and branding are not licensed under the GPL"
---

Press Command-K inside MacTools, or bind a global shortcut, to search actions, settings, workflows, and plugins from a single Command Palette. You assemble custom menu bar panels by dragging live widgets, quick controls, and feature rows between panels, with separate light and dark themes plus iTerm2, Base16, and Base24 imports. Plugins install and update from a built-in marketplace and cover screenshots with OCR, encrypted local clipboard history, window switching, display and audio controls, disk cleanup, and calendar views. Automation workflows chain actions with delays and trigger on schedules, calendar events, apps, power, display, or network changes.

MacTools needs macOS 14 or later, though specific features raise that bar. Region recording and per-app volume require macOS 15 or later, and hardware controls depend on device support. The Dynamic Island hover panel needs a matching display, and the experimental Trackpad Scale requires a built-in Force Touch trackpad.

The command-line tool is an experimental Nightly feature on Apple silicon, installed from Settings in a supported Nightly build and then enabled. Clipboard history defaults to a 512 MB capacity and a 30 MB per-item limit.

MacTools checks for app updates automatically and supports 12 languages. The developer states it is local-first with no maintainer-operated analytics or advertising, while some plugins use network access or system permissions as needed.

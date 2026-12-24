---
name: "Convoker"
summary: "Gathers all windows of a chosen app onto your current screen, with split layouts and saved workspaces."
category: "Utilities"
tags:
  - window-management
  - launcher
  - keyboard-shortcuts
repository: "https://github.com/varie-ai/convoker"
website: "https://github.com/varie-ai/convoker"
license: "MIT"
licenseUrl: "https://github.com/varie-ai/convoker/blob/main/LICENSE"
download: "https://github.com/varie-ai/convoker/releases/latest"
macos: "14"
arch: both
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/varie-ai/convoker"
  - "https://github.com/varie-ai/convoker/blob/main/LICENSE"
  - "https://github.com/varie-ai/convoker/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/varie-ai/convoker/releases/download/v0.5.0/Convoker-0.5.0.dmg
    credit: Convoker contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Press Command-Shift-X to open the floating command palette, type an app name, and hit Enter to pull every window of that app onto your current screen. Shift-Enter gathers and maximizes them, while Command-Enter focuses that app and hides everything else. If the app is closed, Convoker launches it and arranges its windows.

You can arrange windows in a grid, cascade, side-by-side, or column layout. Press Tab to pin up to four apps for a side-by-side split, or press Command-Shift-S to save the current setup as a named workspace that spans multiple monitors. Typing the workspace name later launches its apps, places their windows, and hides distractions. Fuzzy matching helps locate apps, and you can change the hotkey from the menu bar icon's Settings menu. An interactive eight-step walkthrough runs on first launch and saves your progress if you stop halfway.

Convoker needs macOS 14 or later and runs on both Apple silicon and Intel Macs. It asks for Accessibility permission to find and move windows. It acts only on demand, runs no background daemons, and works best with Stage Manager turned off. If you build from source, you need Xcode 15 or later.

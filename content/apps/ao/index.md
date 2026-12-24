---
name: "Ao"
summary: "Unofficial desktop client for Microsoft To-Do with themes, keyboard shortcuts and optional global hotkeys."
category: "Productivity"
tags:
  - tasks
  - task-manager
  - cross-platform
repository: "https://github.com/klaudiosinani/ao"
website: "https://klaudiosinani.com/ao"
license: "MIT"
licenseUrl: "https://github.com/klaudiosinani/ao/blob/master/license.md"
download: "https://github.com/klaudiosinani/ao/releases"
freeDownload: true
maintenance: "unmaintained"
maintenanceNote: "No release since May 2019."
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/klaudiosinani/ao"
  - "https://github.com/klaudiosinani/ao/blob/master/license.md"
  - "https://github.com/klaudiosinani/ao/releases"
  - "https://klaudiosinani.com/ao"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/klaudiosinani/ao/master/build/icon.icns"
    credit: "Klaudio Sinani"
    license: "MIT; upstream app icon, trademarks retained"
---

Work through your Microsoft To-Do lists and tasks from a desktop window. The app is unofficial, not affiliated with Microsoft, and licensed under MIT.

- Switch between black (Cmd+B), dark (Cmd+H), and sepia (Cmd+G) themes, or turn on Auto Night Mode with Cmd+Alt+N.
- Shrink the window to enter compact mode, keep it above other windows with Cmd+Shift+P, or scale the text up and down.
- Jump to lists with Cmd+1 through Cmd+9, cycle with Cmd+Tab, and create, rename, complete, or search tasks from the keyboard.
- Turn on global shortcuts under File > Enable Global Shortcut Keys to toggle the window (Cmd+Alt+A), search tasks (Cmd+Alt+F), or create a todo (Cmd+Alt+C) from anywhere.
- Edit any shortcut in `~/.ao.json` or with Cmd+., and delete that file and restart to reset the defaults.

Sign out at any time with Cmd+Alt+Q. Ao also includes update notifications with a checking frequency you can adjust.

Homebrew Cask offers `brew cask install ao`, though the README notes that the Cask is not officially maintained and may lag behind GitHub releases. The latest packaged Mac release is from May 2019, even though the repository received a push in November 2025. That release runs on an older Electron build. To build binaries yourself, run `npm install` and `npm run release` (or the Yarn equivalents).

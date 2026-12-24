---
name: "Tempo"
summary: "Focus timer with pomodoro cycles, kanban boards and session statistics, with all data kept on the Mac."
category: "Productivity"
tags:
  - pomodoro
  - focus
  - kanban
  - task-manager
repository: "https://github.com/Crows-Storm/Tempo"
website: "https://github.com/Crows-Storm/Tempo"
license: "CC-BY-NC-4.0"
sourceAvailability: "source-available"
licenseNotes: "Tempo is licensed under CC BY-NC 4.0. You may copy, share and adapt it for noncommercial purposes with credit to Crows-Storm. Commercial use needs separate permission, and the license grants no trademark or patent rights."
licenseUrl: "https://github.com/Crows-Storm/Tempo/blob/master/LICENSE"
download: "https://github.com/Crows-Storm/Tempo/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Crows-Storm/Tempo"
  - "https://github.com/Crows-Storm/Tempo/blob/master/LICENSE"
  - "https://github.com/Crows-Storm/Tempo/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Crows-Storm/Tempo/master/Tempo-icon.png"
    credit: "Crows-Storm"
    license: "CC-BY-NC-4.0; upstream app icon, trademarks retained"
---

Start a 25-minute focus block, bind it to a task card, and track where your hours go. Tempo pairs an adjustable pomodoro clock (5-minute short breaks, 15-minute long breaks every 4 sessions) with kanban boards that hold custom columns, hour estimates, actual hours and Markdown notes. You can toggle Markdown checkboxes in card previews, drag cards between columns, and use a mini timer or menu-bar clock. A block counts as a pomodoro if it finishes naturally or you complete it after at least 10 minutes; shorter manual completions stay in history marked rotten.

History displays a session calendar, heatmap and Sankey flow chart of apps and windows. Statistics plots trends and application mix. On first launch, Tempo can merge an older Tempo or Pomodoro Logger library without deleting the original folders. It supports English, Simplified Chinese and Japanese, with optional launch at login.

Tempo requires macOS 26.0 or later on Apple silicon, plus Xcode 26 if you build from source. Its DMG is ad-hoc signed and not notarized, so Gatekeeper warns until you right-click and choose Open. CC BY-NC 4.0 bars commercial use without separate permission.

Data stays under Application Support on your Mac, and nothing is uploaded. During a focus session, Tempo samples the frontmost app name and reads window titles only if Accessibility is already granted. App Sandbox and hardened runtime are on.

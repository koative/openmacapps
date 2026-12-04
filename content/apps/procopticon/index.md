---
name: "Procopticon"
summary: "Process explorer that shows a live process tree with about 95 columns, open files, sockets, startup items and code signatures."
category: "Utilities"
tags:
  - system-monitoring
  - processes
  - security
  - developer-utilities
alternativeTo:
  - task-manager
repository: "https://github.com/nicholas-ochoa/Procopticon"
website: "https://github.com/nicholas-ochoa/Procopticon"
license: "MIT"
licenseUrl: "https://github.com/nicholas-ochoa/Procopticon/blob/main/LICENSE"
download: "https://github.com/nicholas-ochoa/Procopticon/releases/latest"
macos: "26"
arch: both
notarized: true
freeDownload: true
homebrew: "nicholas-ochoa/tap/procopticon"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/nicholas-ochoa/Procopticon"
  - "https://github.com/nicholas-ochoa/Procopticon/blob/main/LICENSE"
  - "https://github.com/nicholas-ochoa/Procopticon/releases/tag/v1.0.1"
  - "https://github.com/nicholas-ochoa/Procopticon/blob/main/docs/REFERENCE.md"
  - "https://github.com/nicholas-ochoa/homebrew-tap/blob/main/Casks/procopticon.rb"
  - "https://learn.microsoft.com/en-us/shows/inside/task-manager"
assets:
  - path: ./assets/icon.png
    source: https://github.com/nicholas-ochoa/Procopticon/releases/download/v1.0.1/Procopticon-1.0.1.dmg
    credit: Procopticon contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Procopticon lists every process on the Mac as a live tree, with helper processes folded under the app that started them. Pick from roughly 95 columns covering CPU, memory, disk, network, GPU, power and scheduling, then double-click a process to open its properties.

- The properties window shows threads, open files, sockets, loaded modules, memory regions, environment variables, logs, crash reports and the code signature.
- Search works by name, PID, user, path or command line, with regular expressions or JavaScript expressions, saved filters and alerts.
- Processes can be ended, suspended, resumed, restarted or sent any signal, and `sample`, `spindump`, `vmmap`, `lsof` and `fs_usage` run from the menu.
- A services view covers launchd jobs, login items, extensions and cron jobs.
- A privacy view shows which processes use the microphone, camera or screen recording.

Windows users will know the idea. The developer modelled it on Process Explorer and System Informer, and it covers what Task Manager does on Windows while going much deeper into each process. Activity Monitor has fewer columns.

It runs without extra rights. macOS still hides some details of processes owned by other users. A privileged helper fills that gap once you authorise it. Version 1.0.1 needs macOS 26 or later and ships as a Universal disk image, signed and notarized. Nearly all of the code was written with AI tools, and the project publishes a policy on how they are used.

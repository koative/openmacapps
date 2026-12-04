---
name: "TMOP"
summary: "Shows live CPU, memory, disk, network and GPU graphs and lets you end, suspend or reprioritise processes, in a skinnable window."
category: "Utilities"
tags:
  - system-monitor
  - processes
  - cpu
  - cross-platform
alternativeTo: ["task-manager"]
repository: "https://github.com/tekikaito/tmop"
website: "https://tekikaito.github.io/tmop/"
license: "GPL-3.0"
licenseUrl: "https://github.com/tekikaito/tmop/blob/main/LICENSE"
download: "https://github.com/tekikaito/tmop/releases/latest"
macos: "11"
arch: both
notarized: false
homebrew: "tekikaito/tmop/tmop"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/tekikaito/tmop"
  - "https://github.com/tekikaito/tmop/blob/main/LICENSE"
  - "https://github.com/tekikaito/tmop/releases/tag/v0.23.0"
  - "https://tekikaito.github.io/tmop/"
  - "https://github.com/tekikaito/homebrew-tmop/blob/main/Casks/tmop.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/tekikaito/tmop/releases/download/v0.23.0/TMOP-v0.23.0-macos-universal.dmg
    credit: TMOP contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

TMOP shows what the Mac is busy with: live graphs for the processor, each core, memory, disks, network and graphics, and a process list below them. Select a program to end it, end its whole tree, suspend it, change its priority or send it one Unix signal. Tree view puts each process under the one that started it.

The Mac version covers more than processes.

- Startup apps lists launch agents and daemons and switches them off with `launchctl`.
- Services starts, stops and restarts loaded launchd jobs.
- Installed apps lists `.app` bundles and Homebrew packages.
- Disk Space scans a folder into a treemap and moves what you delete to the Trash.
- A Docker page shows containers, images and volumes with their logs.

Benchmarks, a flight recorder and a small always-on-top monitor round it out. Skins, palettes and fonts change the look.

Windows Task Manager has no Mac version. TMOP, written in Rust, is one app on Windows, Linux and macOS with the same pages on each, and on Windows it can stand in for Task Manager. Some readings are missing on the Mac. There are no temperatures, no clock speeds on Apple silicon and no per-process network or GPU columns, and the app hides those fields instead of showing zeros.

It needs macOS 11 or later and ships as one universal build for Apple silicon and Intel. Version 0.23.0 is not notarized, so the first launch needs Open Anyway in Privacy & Security. The developer's Homebrew tap installs it without that prompt.

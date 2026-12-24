---
name: "FindDiskKiller"
summary: "Finds the app, files or disk device behind sustained disk activity, with local monitoring."
category: "Utilities"
tags:
  - disk-usage
  - system-monitoring
  - inspection
repository: "https://github.com/jianyintang/find-disk-killer"
website: "https://finddiskkiller.com"
license: "MIT"
licenseUrl: "https://github.com/jianyintang/find-disk-killer/blob/main/LICENSE"
download: "https://finddiskkiller.com/en/download/"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/jianyintang/find-disk-killer"
  - "https://github.com/jianyintang/find-disk-killer/blob/main/LICENSE"
  - "https://github.com/jianyintang/find-disk-killer/releases/latest"
  - "https://finddiskkiller.com/en/download/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/jianyintang/find-disk-killer/releases/download/v1.3.18/FindDiskKiller-1.3.18.dmg"
    credit: "Jianyin Tang"
    license: "MIT; upstream app icon, trademarks retained"
---

When your disk stays busy, FindDiskKiller helps you track down the app, file, or device behind the activity. It compares CPU, disk I/O, network, memory, and time-range trends for each application. You can pause the Now dashboard, step through samples with the arrow keys, and search or sort apps while sampling continues.

From an app view, you inspect related folders, open files, and recent changes. If you need direct evidence, you start a time-limited trace on a file or folder. It logs requested reads, writes, rates, and the verified process sessions behind them. You can reopen saved trace reports locally, though you should review them before sharing because they may contain private paths.

- Storage Map breaks down disk space across volumes, apps, developer tools, simulators, containers, and AI agent data.
- Conversation review inspects local sessions from Codex, Claude Code, OpenCode, Gemini CLI, and Pi before you delete anything.
- Disks and History link mounted volumes to physical devices and keep longer-term trends.
- Separate metrics distinguish process-requested I/O from physical device throughput and mark missing data as unavailable.

FindDiskKiller requires macOS 14 or later on Apple silicon or Intel Macs. Basic monitoring needs no administrator approval, while file tracing asks for permission when started and protected locations may need Full Disk Access. The developer says everything runs locally with no ads, telemetry, analytics, or tracking SDKs, and no uploads of process names, file paths, or disk serial numbers. The download is signed and notarized by Apple.

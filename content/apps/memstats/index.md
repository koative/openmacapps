---
name: "MemStats"
summary: "Menu bar monitor for memory use, swap, memory pressure and top apps and processes, broken down per user."
category: "Utilities"
tags:
  - system-monitoring
  - monitoring
  - menu-bar
  - memory
repository: "https://github.com/sown-oss/MemStats"
website: "https://memstats.chungxon.dev"
license: "MIT"
licenseUrl: "https://github.com/sown-oss/MemStats/blob/main/LICENSE"
download: "https://github.com/sown-oss/MemStats/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/sown-oss/MemStats"
  - "https://github.com/sown-oss/MemStats/blob/main/LICENSE"
  - "https://github.com/sown-oss/MemStats/releases/latest"
  - "https://memstats.chungxon.dev"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/sown-oss/MemStats/releases/download/v1.3.0/MemStats-1.3.0.zip"
    credit: "Le Trung Son"
    license: "MIT; upstream app icon, trademarks retained"
---

When a Mac shared by several accounts slows down, check which user, app, or process is using RAM from one menu bar popover. It also tracks memory pressure, swap, and a short history, with no Dock icon.

- Right-click your own app or process to quit or force quit it; force quit asks first at the row, using Return to confirm or Esc to cancel.
- Hide or reorder Top Users, History, Top Apps, and Top Processes, switching history between line and heatmap and lists to treemaps.
- Adjust the memory interval (1 to 60 seconds) and top-process interval (3 to 60 seconds); shorter polls use more CPU, mostly because each top-process update runs `top`.
- Show 5 to 20 top apps and processes, and toggle Open at Login or Show System Users from the menu.
- Check for Updates opens GitHub Releases, since there is no auto-updater, and Report a Bug opens a prefilled issue form.

Other users' processes and protected system processes like `WindowServer` remain visible, yet MemStats cannot quit them. While closed, memory updates at most every 15 seconds and processes every 60 seconds.

It requires macOS 14 or later on Apple silicon or Intel. Because it disables the App Sandbox to run `top` and read other users' processes, it stays outside the Mac App Store. Releases after 1.3.1 are notarized by Apple; earlier builds need approval in Privacy & Security.

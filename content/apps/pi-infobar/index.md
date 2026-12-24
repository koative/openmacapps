---
name: "Pi Stats"
summary: "Menu bar dashboard for Pi coding agent usage: spend, models, languages, projects and tokens from local session logs."
category: "Developer tools"
tags:
  - menu-bar
  - coding-agents
  - usage-tracking
  - monitoring
repository: "https://github.com/phun333/pi-infobar"
website: "https://github.com/phun333/pi-infobar"
license: "MIT"
licenseUrl: "https://github.com/phun333/pi-infobar/blob/main/LICENSE"
download: "https://github.com/phun333/pi-infobar/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/phun333/pi-infobar"
  - "https://github.com/phun333/pi-infobar/blob/main/LICENSE"
  - "https://github.com/phun333/pi-infobar/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/phun333/pi-infobar/main/macos/Resources/AppIcon.icns"
    credit: "phun333"
    license: "MIT; upstream app icon, trademarks retained"
---

Check what your Pi coding agent sessions cost today from the macOS menu bar, then open the popover to see where tokens and edits went. The app reads local JSONL logs under `~/.pi/agent/sessions`, caches daily totals, and uses each message's recorded `usage.cost` rather than estimates. Choose 1d, 7d, 30d, or All across every tab to inspect spend charts, models, projects from `cwd`, tokens, and tools. Languages are ranked by lines written using `edit` and `write` file extensions.

In the Overview tab, each session row shows its UUID, duration, and project folder. Click a row to reveal its `.jsonl` file in Finder or copy its UUID. You can hide the session list in Settings under General and turn on launch at login. The same repository includes a Windows system tray version.

Pi Stats requires macOS 14 or later and runs as a universal binary on Apple Silicon and Intel. Because it is unsigned and not notarized, macOS may warn that it is damaged on first launch. Clearing `com.apple.quarantine` with `xattr` once removes the Gatekeeper block.

Local mode makes no network requests. Optional remote mode uses `rsync` over SSH to pull `*.jsonl` logs from a host you configure into a separate local cache, and nothing is uploaded.

---
name: "MacNTop"
summary: "Menu bar system monitor for CPU, memory, network, disk and processes, with retro CRT themes."
category: "Utilities"
tags:
  - system-monitoring
  - menu-bar
  - monitoring
  - retro
alternativeTo:
  - istat-menus
repository: "https://github.com/CorvidLabs/MacNTop"
website: "https://github.com/CorvidLabs/MacNTop"
license: "MIT"
licenseUrl: "https://github.com/CorvidLabs/MacNTop/blob/main/LICENSE"
download: "https://github.com/CorvidLabs/MacNTop/releases/latest"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/CorvidLabs/MacNTop"
  - "https://github.com/CorvidLabs/MacNTop/blob/main/LICENSE"
  - "https://github.com/CorvidLabs/MacNTop/releases"
---

Left-click the menu bar icon to inspect per-core CPU sparklines, upload and download rates, volume usage, disk I/O, and your top processes. Memory is broken into active, wired, and compressed segments, and a CPU or MEM toggle re-sorts the process list. Right-click to pick a CRT theme with phosphor glow and scanlines, choose light mode, or detach the dashboard into a floating window that stays on top across spaces. Open the context menu and press Command-W to toggle window mode or Command-Q to quit.

MacNTop is distributed outside the Mac App Store because it uses restricted system APIs. Disk I/O monitoring requires IOKit access, and the process list covers only processes owned by the current user.

Running it requires macOS 14 Sonoma or later. A prebuilt zip download is available, or you can run it from source with Swift. Building from source requires Swift 6.0 or Xcode 16 and uses the AppState dependency. Unlike iStat Menus, MacNTop is an MIT-licensed open source project. Releases are signed with a Developer ID and notarized.

The developer states that MacNTop runs locally and neither collects nor transmits data. Your selected theme is persisted automatically in UserDefaults.

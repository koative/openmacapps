---
name: "TunnelFlow"
summary: "Open-source SSH tunnel manager for local, remote and SOCKS5 forwards, with auto-reconnect and a compact mini mode."
category: "Developer tools"
tags:
  - network
  - ssh
  - developer-utilities
repository: "https://github.com/XRSec/TunnelFlow"
website: "https://github.com/XRSec/TunnelFlow"
license: "MIT"
licenseUrl: "https://github.com/XRSec/TunnelFlow/blob/main/LICENSE"
download: "https://github.com/XRSec/TunnelFlow/releases/latest"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/XRSec/TunnelFlow"
  - "https://github.com/XRSec/TunnelFlow/blob/main/LICENSE"
  - "https://github.com/XRSec/TunnelFlow/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/XRSec/TunnelFlow/main/src-tauri/icons/icon.icns"
    credit: "XRSec"
    license: "MIT; upstream app icon (converted from .icns, resized), trademarks retained"
---

TunnelFlow keeps SSH port forwards organized in one window instead of scattered terminal sessions. You can switch the interface between English and Simplified Chinese on the fly, and that toggle updates the macOS application menu as well. The README shows screenshots of General, Connection, Advanced, Source Mode, and Mini Mode screens.

- Local (`-L`), remote (`-R`), and dynamic SOCKS5 (`-D`) SSH port forwards
- Vertical drag-and-drop reordering with group hierarchy support
- System tray menu paired with a floating 370x660 mini mode
- Heartbeat checks, visual retry configuration, and automatic reconnection
- Live traffic metrics with exact process lifecycle management

The app is built with Tauri and React, and releases include macOS builds for Apple silicon (`aarch64`), Intel (`x64`), and universal Macs. Windows and Linux installers are published alongside them.

The repository README gives pnpm commands to preview the web UI on localhost or compile the desktop app yourself under the MIT license.

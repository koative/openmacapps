---
name: "Tarn Browser"
summary: "Browses with vertical tabs, Spaces, Split View and built-in ad and tracker blocking, driven mostly from the keyboard."
category: "Internet"
tags:
  - browser
  - privacy
  - keyboard-shortcuts
  - tabs
  - workspaces
  - cross-platform
alternativeTo: ["arc"]
repository: "https://github.com/Quavon-dev/tarn-browser"
website: "https://tarnbrowser.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/Quavon-dev/tarn-browser/blob/main/LICENSE"
download: "https://github.com/Quavon-dev/tarn-browser/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Quavon-dev/tarn-browser"
  - "https://github.com/Quavon-dev/tarn-browser/blob/main/LICENSE"
  - "https://github.com/Quavon-dev/tarn-browser/releases/tag/v0.1.9"
  - "https://tarnbrowser.com/download"
  - "https://tarnbrowser.com/guides/move-from-arc"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Quavon-dev/tarn-browser/blob/main/packaging/Tarn.icns
    credit: Tarn Browser contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tarn is a web browser built around one field and the keyboard. Type in it to open an address, search, jump to an open tab or run a browser action, and nearly every command has a shortcut you can rebind; Command-/ lists them all. Tabs run down a sidebar, with pinned tabs that remember their page, folders, tab groups and Split View for up to four tabs.

Spaces each get their own name, colour, icon and theme, and profiles keep cookies, history and site data fully apart. Private spaces and burner tabs live only in memory. Coming from Arc, Tarn imports Arc's history, bookmarks, spaces, pinned tabs and folders. The real difference underneath: on the Mac, Tarn draws pages with the system's WebKit engine, with Chromium as an option, where Arc is built on Chromium.

Blocking is part of the browser:

- Shield blocks ads and trackers, strips tracking parameters and keeps pages away from your local network.
- Strict adds HTTPS-only browsing, and Lockdown turns off JavaScript and keeps no site data. Each level can be set per site.
- Filter lists cover ads, cookie banners, YouTube ads, pop-ups, malware and phishing sites, and are signed and updated daily.

An assistant can read the page with you through the Claude API, Claude Code, Codex, Ollama or the system's on-device model, and coding agents can browse in a window of their own over MCP. Both stay off until you turn them on. Tarn has no accounts and sends no telemetry.

Tarn is pre-1.0, and settings or stored data can change between releases without a migration. The Mac app needs macOS 14 or later. The 0.1.9 download is notarized and built for Apple silicon only, although the project lists Intel support. Versions for Windows and Linux are available too, and iOS and Android builds are in testing.

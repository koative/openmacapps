---
name: "DockLens"
summary: "Shows live thumbnails of an app's windows when you hover its Dock icon, with close, minimize, and full-screen controls."
category: "Utilities"
tags:
  - dock
  - window-management
  - menu-bar
repository: "https://github.com/firstfu/DockLens-app"
website: "https://firstfu.github.io/DockLens-app/"
license: "GPL-3.0"
licenseUrl: "https://github.com/firstfu/DockLens-app/blob/main/LICENSE"
download: "https://github.com/firstfu/DockLens-app/releases/latest"
macos: "26"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/firstfu/DockLens-app"
  - "https://github.com/firstfu/DockLens-app/blob/main/LICENSE"
  - "https://github.com/firstfu/DockLens-app/releases"
  - "https://firstfu.github.io/DockLens-app/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/firstfu/DockLens-app/main/DockLens/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "DockLens contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Pause the pointer over an app's Dock icon to inspect every open window in a preview panel, including minimized windows and those on other Spaces. Click a thumbnail to switch directly, or use preview controls and single-key shortcuts (W, M, H, Q) to close, minimize, hide, or quit. Windows closed in apps that keep running stay listed, and a Recently Closed section lets you reopen closed files.

Hovering Calendar displays today's and tomorrow's agenda with Join buttons for Zoom, Meet, and Teams links, even when Calendar is closed. Spotify and Music gain a playback bar right in the preview.

DockLens runs as a universal binary on Apple silicon and Intel, and it requires macOS 26 or later. It is not notarized yet, so macOS blocks the first launch until you click Open Anyway in System Settings, Privacy & Security. Accessibility is required, while Screen Recording is optional; skipping Screen Recording falls back to icon-and-title rows. Calendars and Automation permissions are requested only when you use those features. From version 1.0.4 on, releases share a signing certificate so permissions stay intact across updates.

The app makes no network connections unless you click Check for Updates or turn on weekly checks in Settings, which sends a single request to the GitHub API. Thumbnails remain local, and the Recently Closed document list stays in memory only until DockLens quits.

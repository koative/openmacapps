---
name: "MAC-LIMPO"
summary: "Free menu bar cleaner for developer leftovers such as Xcode, Docker and caches, with a disk space treemap."
category: "Utilities"
tags:
  - cleanup
  - disk-usage
  - xcode
  - storage
alternativeTo:
  - cleanmymac
  - daisydisk
repository: "https://github.com/alexkads/MAC-LIMPO"
website: "https://alexkads.github.io/MAC-LIMPO/"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/alexkads/MAC-LIMPO/blob/main/LICENSE"
download: "https://github.com/alexkads/MAC-LIMPO/releases/latest"
arch: apple-silicon
macos: "26.6"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/alexkads/MAC-LIMPO"
  - "https://github.com/alexkads/MAC-LIMPO/blob/main/LICENSE"
  - "https://github.com/alexkads/MAC-LIMPO/releases"
  - "https://alexkads.github.io/MAC-LIMPO/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/alexkads/MAC-LIMPO/main/Assets.xcassets/AppIcon.appiconset/app_icon.png"
    credit: "MAC-LIMPO contributors"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
---

Before a full drive stalls your next build, open MAC-LIMPO from the menu bar to measure space used by Xcode, Docker, simulators, and caches. It scans before deleting, asks for confirmation, and moves files to the Trash when possible so you can undo a cleanup.

Unlike CleanMyMac, MAC-LIMPO is free and open source under GPL-3.0-or-later. It follows your Mac language in English or Portuguese, offers four themes, and can show optional on-device storage suggestions through Apple Intelligence.

- Development categories cover Xcode DerivedData and archives, Docker data, node_modules, Rust target folders, package caches, IDE caches, and local AI models.
- System, browser, and communication groups handle logs, temporary files, browser caches, uninstalled app leftovers, and chat attachments.
- Disk X-Ray builds a zoomable treemap colored by file type and a GPU-rendered 3D view with Quick Look and Finder links.
- App Intents expose cleaning actions to Shortcuts, Spotlight, and Siri, and send a notification when a cleanup finishes with the popover closed.

MAC-LIMPO requires macOS 26.6 or later on Apple silicon. The release package is not notarized, so you must right-click it and choose Open. A shell script option compiles the app locally using Command Line Tools or Xcode with Swift 6.4 in 2 to 5 minutes, which avoids Gatekeeper warnings. The developer states it collects no telemetry and needs no account or subscription.

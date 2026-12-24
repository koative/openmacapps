---
name: "FilePilot"
summary: "Changes which app opens each file type and URL scheme, with search, diagnostics and JSON backup and restore."
category: "Utilities"
tags:
  - file-associations
  - launch-services
  - default-apps
  - url-schemes
repository: "https://github.com/birdyzzz/FilePilot"
website: "https://github.com/birdyzzz/FilePilot"
license: "MIT"
licenseUrl: "https://github.com/birdyzzz/FilePilot/blob/main/LICENSE"
download: "https://github.com/birdyzzz/FilePilot/releases/latest"
macos: "15"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/birdyzzz/FilePilot"
  - "https://github.com/birdyzzz/FilePilot/blob/main/LICENSE"
  - "https://github.com/birdyzzz/FilePilot/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/birdyzzz/FilePilot/main/FilePilot/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "FilePilot contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Stop files from opening in the wrong app by viewing and changing macOS defaults through Launch Services. FilePilot covers file extensions, URL schemes, and default browser and mail settings in one window.

- Search (`⌘F`), filter, and sort default handlers by extension, or switch sidebar views with `⌘⇧1-6`.
- Inspect installed apps in `/Applications` with their declared file types and URL schemes.
- Run diagnostics to find missing apps or invalid handlers and trigger one-click repairs.
- Export (`⌘E`) and import (`⌘I`) associations as JSON; import skips unchanged defaults to avoid repeated macOS confirmation prompts.

FilePilot requires macOS 15 or later, and building from source needs Xcode 16 or later. The release is unsigned, so first launch requires choosing Open Anyway in System Settings under Privacy & Security. The app is localized in English and Simplified Chinese.

Everything runs on your Mac. The developer says FilePilot collects no data and makes no network requests.

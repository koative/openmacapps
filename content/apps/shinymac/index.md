---
name: "ShinyMac"
summary: "Free, open-source Mac cleaner: junk and Xcode cleanup, an uninstaller that removes leftovers, and a large-file disk map."
category: "Utilities"
tags:
  - cleanup
  - disk-usage
  - storage
  - native
alternativeTo:
  - cleanmymac
repository: "https://github.com/pballada/shinyMac"
website: "https://github.com/pballada/shinyMac"
license: "MIT"
licenseUrl: "https://github.com/pballada/shinyMac/blob/main/LICENSE"
download: "https://github.com/pballada/shinyMac/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/pballada/shinyMac"
  - "https://github.com/pballada/shinyMac/blob/main/LICENSE"
  - "https://github.com/pballada/shinyMac/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/pballada/shinyMac/main/Support/AppIcon.png"
    credit: "Pau Ballada"
    license: "MIT; upstream app icon, trademarks retained"
---

ShinyMac clears caches, Xcode build data, and leftover app files after showing a review list. Every scan opens a review list first, followed by a confirmation showing item count and destination. ShinyMac targets system junk, browser history and cookies, Docker and package-manager caches, and old local cloud downloads, checking only files untouched for six months by default. Its uninstaller sweeps 22 Library locations, and a reset option keeps the app while wiping its data. You also get SHA-256 duplicate checks, a sunburst disk map, login items, app permissions, and hidden macOS settings.

Without Full Disk Access, macOS hides Safari data, Mail downloads, the Trash, and some caches from scans. Official releases are signed, notarized universal builds for Apple silicon and Intel. CI builds from `main` use ad-hoc signing, so the first launch needs right-click and Open. Building from source needs Xcode 26 or later.

Apps, leftovers, and large files go to the Trash by default; caches and logs delete outright unless you change Settings. If you are looking at CleanMyMac, ShinyMac is free and open source under MIT, with no account or subscription. It checks GitHub releases for updates and verifies the Developer ID signature before installing. No telemetry or tracking is included, according to the developer.

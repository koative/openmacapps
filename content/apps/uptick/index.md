---
name: "Uptick"
summary: "A Mac app updater that finds updates from the App Store, Sparkle, Electron and Homebrew, then verifies and installs them."
category: "Utilities"
tags:
  - updates
  - homebrew
  - native
repository: "https://github.com/chengffei/uptick"
website: "https://chengffei.github.io/uptick/"
license: "GPL-3.0"
licenseUrl: "https://github.com/chengffei/uptick/blob/main/LICENSE"
download: "https://github.com/chengffei/uptick/releases/latest"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/chengffei/uptick"
  - "https://github.com/chengffei/uptick/blob/main/LICENSE"
  - "https://github.com/chengffei/uptick/releases/latest"
  - "https://chengffei.github.io/uptick/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/chengffei/uptick/main/Resources/AppIcon.icns"
    credit: "Uptick contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Scan `/Applications` and `~/Applications` in Uptick to check for updates across the Mac App Store, Sparkle feeds, Electron feeds, and Homebrew casks. For other apps, it downloads a shared recipe list of GitHub releases and Installomator labels before each check. When a source numbers versions differently from the app, Uptick flags the result for review instead of guessing.

Uptick requires macOS 14 or later and is marked as early software. Builds are signed but not notarized, so macOS blocks the first launch from a disk image until you click Open Anyway in System Settings under Privacy & Security. Installing via Homebrew or its curl install script avoids that warning.

Pressing Update checks the package signature and developer, quits the app, trashes the old copy, and installs the replacement. App Store apps open their store page, and `.pkg` installers save to Downloads. You can skip versions, ignore apps, add local sources, or move stale apps to the Trash with optional Pearcleaner or AppCleaner handoff.

The first replacement may trigger an App Management permission prompt, and a CLI tool shares the same engine. Background checks stay off by default; enabling daily or weekly runs registers a bundled LaunchAgent that notifies you and quits. Lookups query Apple's public lookup API, Homebrew's cask list, app feeds, and GitHub.

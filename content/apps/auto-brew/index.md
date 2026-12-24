---
name: "AutoBrew"
summary: "Upgrades Homebrew packages in the background with pre-upgrade snapshots, selective update policies, and a cask browser."
category: "Utilities"
tags:
  - homebrew
  - package-manager
  - menu-bar
  - updates
repository: "https://github.com/marcelrgberger/auto-brew"
website: "https://github.com/marcelrgberger/auto-brew"
license: "MIT"
licenseUrl: "https://github.com/marcelrgberger/auto-brew/blob/main/LICENSE"
download: "https://github.com/marcelrgberger/auto-brew/releases/latest"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/marcelrgberger/auto-brew"
  - "https://github.com/marcelrgberger/auto-brew/blob/main/LICENSE"
  - "https://github.com/marcelrgberger/auto-brew/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/marcelrgberger/auto-brew/main/AutoBrew/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "DigitalFreedom Global LLC"
    license: "MIT; upstream app icon, trademarks retained"
---

Leave your Mac idle for 30 minutes and AutoBrew runs Homebrew updates, policy checks, selective upgrades, and cleanup once daily. Idle detection works while the screen is locked, or you can pick a fixed daily time.

- Set patch, minor, and major rules for casks and formulae: install, wait, ask first, or skip. Per-package overrides live in BrewStore.
- Roll back auto-installed cask upgrades with a live snapshot in one click from History. Snapshots are skipped below the free-space threshold. Failed cask upgrades retry automatically after 1, 4, and 12 hours, up to three retries.
- Browse and install casks in BrewStore, read `brew doctor` findings, remove orphaned formulae, and manage named collections.
- Export app data, optionally store snapshots on an external drive, or migrate to another Mac with an `.autobrewbundle` file.
- Trigger runs from the widget, the `autobrew` CLI, or `autobrew://` links. Shortcuts, Siri, and Spotlight expose Install Cask, Snapshot App, and Roll Back Last Upgrade.

AutoBrew requires macOS 14 or later. If Homebrew is missing, onboarding can run the official installer. Releases are Developer ID signed, notarized, and stapled; Sparkle updates verify an EdDSA Ed25519 signature.

The developer says there is no telemetry, backend, or account. Inline GitHub release notes use unauthenticated API requests cached for 7 days, subject to GitHub's 60 requests per hour limit. Cask detail views send an HTTP HEAD request for download size, and Discover sorts by Homebrew install analytics. Seven and 90 days after first launch, it asks you to star or sponsor the project.

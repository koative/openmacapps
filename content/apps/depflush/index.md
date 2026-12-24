---
name: "Depflush"
summary: "Finds space left by developer leftovers such as Docker data, node_modules and old caches, and previews before removing."
category: "Utilities"
tags:
  - disk-cleaner
  - storage
  - cleanup
  - developer-utilities
repository: "https://github.com/cypgoat/depflush"
website: "https://depflush.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/cypgoat/depflush/blob/main/LICENSE"
download: "https://github.com/cypgoat/depflush/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/cypgoat/depflush"
  - "https://github.com/cypgoat/depflush/blob/main/LICENSE"
  - "https://github.com/cypgoat/depflush/releases"
  - "https://depflush.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/cypgoat/depflush/main/Resources/AppIcon.icns"
    credit: "Web Loupe (Cyprien Nkeneng)"
    license: "Icon not covered by the GPL-3.0 code license; trademarks retained"
---

Before deleting gigabytes of build leftovers, you preview every item Depflush finds across Docker data, old dependencies, caches, SQL dumps, and duplicate media. It flags unused pullable Docker images and build cache, along with `vendor` and `node_modules` folders in projects untouched for 12 months. Cache scans cover browsers, Xcode DerivedData, package managers, and older JetBrains versions. For duplicate SQL dumps over 100 MB and duplicate photos or videos, Depflush checks file size and SHA-256 hashes while keeping one original. It skips undownloaded iCloud files, APFS clones, the Photos library, and app bundles.

Nothing is removed without confirmation, and items go to the Trash by default with permanent deletion kept opt-in. Risky entries such as Docker containers, volumes, and locally built images are never preselected. Your home, Documents, Desktop, Library, and project folders stay protected, while caches for running apps stay locked until you quit them. A menu bar item tracks free space, shows space macOS frees on demand separately, and notifies you below a threshold. Emptying the Trash runs in the background.

Depflush requires macOS 14 Sonoma or later on Apple silicon or Intel Macs, and supports English, German, and French. You can install it via Homebrew or build from source using Xcode Command Line Tools. Releases are not notarized by Apple yet, so macOS blocks the first launch until you click Open Anyway in System Settings under Privacy & Security. The developer states the app makes no network calls and includes no analytics or account.

---
name: "OpenNavo"
summary: "Browses more than 7,700 Homebrew casks like an app store and installs, updates or removes them with a click."
category: "Utilities"
tags: ["homebrew", "package-manager", "app-management", "updates", "uninstaller"]
repository: "https://github.com/opennavo/OpenNavo"
website: "https://opennavo.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/opennavo/OpenNavo/blob/main/LICENSE"
download: "https://github.com/opennavo/OpenNavo/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/opennavo/OpenNavo"
  - "https://github.com/opennavo/OpenNavo/blob/main/LICENSE"
  - "https://github.com/opennavo/OpenNavo/releases/tag/desktop-v0.1.40"
  - "https://opennavo.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/opennavo/OpenNavo/blob/main/apps/desktop/src-tauri/icons/icon.icns
    credit: OpenNavo contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

OpenNavo puts Homebrew's catalogue of Mac apps behind a store-style window. You browse categories, rankings drawn from real install counts and editors' picks, open an app's page for its description, screenshots and release notes, and press Install. Homebrew does the work, and the actual `brew` command and its output show in a task queue, with logs and a retry button when something fails.

Updates are checked on a schedule and can be applied one at a time or all together. Apps that update themselves and apps you pin are handled separately, and OpenNavo asks before updating an app that is running. It only runs cask commands, never formula ones.

- Uninstall works for apps from any source, including the App Store, disk images and PKG installers, and lists every related file found before removal.
- A cleanup scan looks for caches, logs, developer caches, old Homebrew downloads and leftovers of deleted apps, without changing anything until you confirm.
- A system monitor shows CPU, GPU, memory, disk, network, battery, temperatures and fans, with optional menu bar items.
- Every install, update and removal is recorded, and Brewfiles can be imported and exported.

There is no account. Search understands English and Chinese names and Pinyin, and Homebrew mirrors in China can be switched in one click. The interface comes in ten languages, including English, Simplified and Traditional Chinese, Japanese, Spanish, German and French.

OpenNavo needs macOS 13 or later and ships as a Universal disk image for Apple silicon and Intel, signed and notarized. It is built with Tauri and Rust.

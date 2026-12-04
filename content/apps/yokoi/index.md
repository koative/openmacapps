---
name: "Yokoi"
summary: "Finds the space developer toolchains leave behind, from node_modules to simulators, and cleans it through the Trash."
category: "Developer tools"
tags:
  - disk-cleaner
  - cleanup
  - storage
  - developer-utilities
repository: "https://github.com/indieocean/yokoi"
website: "https://indieocean.github.io/yokoi/"
license: "GPL-3.0"
licenseUrl: "https://github.com/indieocean/yokoi/blob/main/LICENSE"
download: "https://github.com/indieocean/yokoi/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "indieocean/tap/yokoi"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/indieocean/yokoi"
  - "https://github.com/indieocean/yokoi/blob/main/LICENSE"
  - "https://github.com/indieocean/yokoi/releases/tag/v1.7.0"
  - "https://github.com/indieocean/homebrew-tap/blob/main/Casks/yokoi.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/indieocean/yokoi/blob/main/Yokoi/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png
    credit: Yokoi contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Yokoi scans a developer's Mac for the gigabytes that toolchains leave behind and shows what it found and why. You review each group, tick what goes, and it moves the files to the Trash with a log you can undo from.

- Project folders: `node_modules` for npm, pnpm, Yarn and Bun, marked stale after 90 untouched days, with active projects left unchecked.
- Build output such as Rust `target`, `.build`, DerivedData, `.gradle`, `.venv`, `.next` and Unity or Unreal caches, matched only next to the project's own marker file.
- Package caches for JavaScript, Python, Homebrew, Cargo, Go, Gradle, Maven, NuGet, Flutter, SwiftPM and CocoaPods, plus Xcode simulators and Android emulator images.
- Caches and logs of AI tools such as Claude Code, Codex and Ollama, with session history marked for review and never preselected.
- Large files, screenshot clutter, and `.DS_Store` or AppleDouble files on external drives.

Every location carries a tag of Safe, Re-download or Review. Sizes only count what cleaning would free, so caches shared through hard links are not counted twice. Running emulators, editors and Docker hold back their own caches until they quit.

The developer says Yokoi has no account, analytics or telemetry. The notarized disk image is a Universal build for Apple silicon and Intel and needs macOS 14 Sonoma or later. The interface follows the Mac's language across eleven, among them Japanese, Chinese, Korean, Arabic and Hebrew.

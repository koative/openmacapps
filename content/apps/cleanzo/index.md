---
name: "Cleanzo"
summary: "Cleans caches and junk, sizes what AI and developer tools store, and uninstalls apps, moving personal files to the Trash."
category: "Utilities"
tags: ["cleanup", "disk-cleaner", "uninstaller", "developer-utilities", "coding-agents", "menu-bar"]
alternativeTo: ["cleanmymac"]
repository: "https://github.com/echoVic/cleanzo"
website: "https://cleanzo.echovic.com"
license: "MIT"
licenseUrl: "https://github.com/echoVic/cleanzo/blob/master/LICENSE"
download: "https://github.com/echoVic/cleanzo/releases/latest"
macos: "12"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "echovic/tap/cleanzo"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/echoVic/cleanzo"
  - "https://github.com/echoVic/cleanzo/blob/master/LICENSE"
  - "https://github.com/echoVic/cleanzo/releases/tag/v0.7.0"
  - "https://cleanzo.echovic.com"
  - "https://github.com/echoVic/homebrew-tap"
  - "https://macpaw.com/cleanmymac"
assets:
  - path: ./assets/icon.png
    source: https://github.com/echoVic/cleanzo/releases/download/v0.7.0/cleanzo-0.7.0-arm64.dmg
    credit: Cleanzo contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Cleanzo scans your Mac for space you can get back and lists it by group before anything is removed: system junk, app and browser caches, update leftovers, developer tools and folders you add yourself. You expand each group, tick what should go, and can stop at any point. Caches that apps rebuild are deleted, while anything of your own goes to the Trash.

Its focus is the clutter AI and developer tools leave behind. It sizes the sessions and caches of Claude Code, Codex and OpenCode, the local models of Ollama, Hugging Face, LM Studio and llama.cpp, and package caches from npm, pnpm, Bun, pip, Cargo, Go and Xcode. Worktrees that coding agents created can be moved to the Trash whole, and leftover processes from closed agent sessions are listed with their ports.

- A disk view shows the largest folders, big files and groups of similar photos.
- The apps list shows version, size, last use and seven-day growth, checks for updates and uninstalls with leftovers.
- A status page reads chip, memory, disk, network, battery and temperature, and can put readings in the menu bar.
- A keep-awake switch blocks sleep for one, two or four hours.

Deletion stays inside your home folder and temporary folders. The Keychain, iCloud and cloud-drive folders, Mail, Messages, the Photos library and `~/.ssh` are never touched. The app needs no administrator rights, has no account and sends no telemetry.

CleanMyMac covers similar ground as a closed-source app. Cleanzo is open source and adds the AI-tool view.

Cleanzo needs macOS 12 or later on Apple silicon; there is no Intel build. The download is signed with a Developer ID and notarized. The interface is in Simplified Chinese and English and follows the system language.

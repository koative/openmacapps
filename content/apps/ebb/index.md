---
name: "Ebb"
summary: "Shows what fills your disk, plans cleanups you review before anything moves, and keeps every removal undoable."
category: "Utilities"
tags:
  - disk-cleaner
  - cleanup
  - storage
  - disk-usage
  - uninstaller
  - cross-platform
alternativeTo:
  - cleanmymac
repository: "https://github.com/ege-arhan/ebb"
website: "https://github.com/ege-arhan/ebb"
license: "Apache-2.0"
licenseUrl: "https://github.com/ege-arhan/ebb/blob/main/LICENSE"
download: "https://github.com/ege-arhan/ebb/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
homebrew: "ege-arhan/tap/ebb"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ege-arhan/ebb"
  - "https://github.com/ege-arhan/ebb/blob/main/LICENSE"
  - "https://github.com/ege-arhan/ebb/releases/tag/v0.6.0"
  - "https://github.com/ege-arhan/homebrew-tap/blob/main/Casks/ebb.rb"
  - "https://macpaw.com/cleanmymac"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ege-arhan/ebb/blob/main/apps/desktop/src-tauri/icons/icon.icns
    credit: Ebb contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Ebb scans your disk, draws the used space as water with a pale band for the part it can safely free, and turns each cleanup into a plan. You read the plan, apply it, and everything goes to the Trash with a journal that can undo it for 90 days.

Smart Clean gathers caches, old installers, idle project build folders and the Trash into one plan. System folders, your home folder root, key stores, cloud-sync folders and Git repositories with uncommitted changes are never touched.

- Duplicate files can become copy-on-write clones on APFS, which frees space without deleting anything, and rarely opened folders can be compressed in place.
- A developer section finds old `node_modules`, `target`, `.venv` and `Pods` folders, and runs the cleanups of Docker, Homebrew, Xcode simulators, npm and pip.
- The app uninstaller removes an app with its support files, caches, preferences and containers in one reviewed plan.
- A health page shows memory pressure, the heaviest apps and login items, without RAM boosters.
- Coding agents and a local model through Ollama or LM Studio can scan and propose plans over MCP, but cannot delete.

CleanMyMac adds malware scanning and optimisation tasks under a subscription. Ebb has no paid tier and limits itself to storage, apps and startup items.

The disk images come separately for Apple silicon and Intel, with macOS 12 or later in the bundle. They are not code-signed, so you approve the first launch in Privacy & Security. The interface is in English, Turkish, German, Spanish and French, and a CLI and Windows and Linux builds are also published.

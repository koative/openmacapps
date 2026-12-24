---
name: "FinderSearch"
summary: "Browses files on macOS with fuzzy filename search powered by the fsearch index."
category: "Utilities"
tags:
  - search
  - files
  - finder
  - file-manager
alternativeTo: ["everything"]
repository: "https://github.com/zeusinsight/FinderSearch"
website: "https://github.com/zeusinsight/FinderSearch"
license: "MIT"
licenseUrl: "https://github.com/zeusinsight/FinderSearch/blob/main/LICENSE"
download: "https://github.com/zeusinsight/FinderSearch/releases"
macos: "15"
arch: apple-silicon
notarized: false
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/zeusinsight/FinderSearch"
  - "https://github.com/zeusinsight/FinderSearch/blob/main/LICENSE"
  - "https://github.com/zeusinsight/FinderSearch/blob/main/THIRD_PARTY_NOTICES.md"
  - "https://github.com/zeusinsight/FinderSearch/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/zeusinsight/FinderSearch/releases/download/v0.4.9/FinderSearch-0.4.9-AppleSilicon.dmg
    credit: FinderSearch contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Type part of a filename to locate files across your Mac, then preview, rename, or move them in one window. FinderSearch uses the vendored fsearch engine to index and search locally, so your files are never uploaded. Think of Everything on Windows, with file management built in.

- Matches filenames fuzzily with relevance ranking, folder scoping, and filters like `ext:pdf` and `mtime:<7d`.
- Switches between icon, list, column, and gallery views with Quick Look previews and tabs that restore on relaunch.
- Handles copy, move, batch rename, ZIP tools, tags, sharing, Trash, and undo with conflict choices and transfer progress.
- Waits 50 ms after you stop typing before searching, or submits immediately when you press Return.

It requires macOS 15 or later. The release is for Apple silicon. The DMG is not Developer ID signed or notarized, so you may need Open Anyway in Privacy & Security on first launch. Grant Full Disk Access to search protected folders, then reopen the app while the first index builds.

FinderSearch is still early and targets filename lookup rather than file contents. AirDrop, Finder extensions, saved smart folders, folder merging, and persistent undo history are not supported yet.

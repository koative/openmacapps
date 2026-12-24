---
name: "Radix"
summary: "Analyzes disk space with sunburst and treemap views, scan comparisons, and a review pile before files go to the Trash."
category: "Utilities"
tags:
  - disk-usage
  - storage
  - visualization
  - cleanup
  - native
alternativeTo:
  - daisydisk
  - wiztree
  - treesize
repository: https://github.com/colinvkim/Radix
website: https://tryradix.app
license: "MIT"
licenseUrl: https://github.com/colinvkim/Radix/blob/main/LICENSE
download: https://github.com/colinvkim/Radix/releases/latest
arch: both
macos: "14"
homebrew: "radix"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/colinvkim/Radix
  - https://github.com/colinvkim/Radix/blob/main/LICENSE
  - https://github.com/colinvkim/Radix/releases
  - https://tryradix.app
assets:
  - path: ./assets/icon.png
    source: https://github.com/colinvkim/Radix/blob/main/icon.png
    credit: "Colin Kim"
    license: "MIT; upstream project asset, trademarks retained"
---

Drop a folder into Radix to scan where your disk space went, then switch between sunburst and treemap views to trace large items. You can double-click folders to drill in, or use Smart Locations for mounted volumes, Home, Desktop, Documents, Downloads, Library, and Applications.

- Search the current focus or whole scan, filter by kind or allocated size, preview files with Quick Look, and jump with Go to Path.
- Collect items across multiple scans in the Discard Pile with undo and redo, then move them to the Trash or delete them permanently.
- Turn on read-only mode in Settings to block destructive actions, or drag files straight into Finder or another app.
- Export scans as compressed `.radixscan` snapshots, turn on autosave after full scans, and compare two scans to spot changes.
- Reuse earlier results on follow-up scans, avoid double-counting full APFS clones, and let the current folder refresh when its contents change.

Radix requires macOS 14 or later and ships as a universal binary for Intel and Apple silicon. Unlike WizTree, Radix runs natively on macOS. It works on folders you can already access, and guides you to enable Full Disk Access in System Settings when permissions hide files. You can also install it via Homebrew.

Automatic updates run through Sparkle. Usage statistics for scans, speeds, and cleanup totals stay stored locally on your Mac.

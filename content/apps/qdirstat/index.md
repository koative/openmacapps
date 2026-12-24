---
name: "QDirStat"
summary: "A disk usage analyzer that shows folders as a sortable size tree and a colour treemap, with built-in cleanup actions."
category: "Utilities"
tags:
  - disk-usage
  - storage
  - visualization
  - cleanup
  - cross-platform
alternativeTo:
  - daisydisk
  - windirstat
  - wiztree
  - treesize
repository: https://github.com/shundhammer/qdirstat
website: https://github.com/jesusha123/qdirstat-macos
license: "GPL-2.0"
licenseUrl: https://github.com/shundhammer/qdirstat/blob/master/LICENSE
download: https://github.com/jesusha123/qdirstat-macos/releases
notarized: true
homebrew: "qdirstat"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/shundhammer/qdirstat
  - https://github.com/shundhammer/qdirstat/blob/master/LICENSE
  - https://github.com/jesusha123/qdirstat-macos
  - https://github.com/jesusha123/qdirstat-macos/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/shundhammer/qdirstat/master/src/icons/qdirstat.svg
    credit: "QDirStat contributors"
    license: "GPL-2.0; upstream project asset, trademarks retained"
---

Point QDirStat at a crowded folder to compare file sizes in a linked directory tree and colored treemap, where each rectangle scales to file size and uses color for file type. Clicking a rectangle jumps straight to the tree entry. You can multi-select in both views, configure exclude rules and columns, and run unlimited user-defined cleanup actions that display their errors and output. Unlike DaisyDisk, QDirStat is open source under the GPL-2.0 license.

The main catch on macOS is distribution. The upstream project builds no Mac binaries itself. Pre-built Mac downloads come from a separate community repository (`jesusha123/qdirstat-macos`) approved by the author, who redirects macOS-specific issues there. If you prefer not to trust a third-party binary, you have to compile the Qt6 source yourself.

Extra views break down disk usage by file extension, file size histogram, file age, and mounted filesystems. To prevent accidental deletions, starting a selection with Shift-Click or Control-Click while a parent item stays selected triggers a restricted mode for that session. Restricted mode drops back to single selection and disables destructive actions until you restart.

Avoid `qdirstat.com`. The author warns visitors not to download from that unrelated site. The build is notarized, so macOS opens it normally. Granting Full Disk Access in System Settings avoids repeated permission prompts during a scan.

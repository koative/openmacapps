---
name: "NotFinder"
summary: "Manages files in tabs and split panes, with Windows Explorer shortcuts, SFTP, Android phones and a disk usage map."
category: "Utilities"
tags:
  - "file-manager"
  - "files"
  - "finder"
  - "sftp"
  - "disk-usage"
  - "android"
alternativeTo:
  - "finder"
  - "forklift"
repository: "https://github.com/PendelinP/NotFinder"
website: "https://notfinder.app"
license: "MIT"
licenseUrl: "https://github.com/PendelinP/NotFinder/blob/main/LICENSE"
download: "https://github.com/PendelinP/NotFinder/releases/latest"
freeDownload: true
macos: "12"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/PendelinP/NotFinder"
  - "https://notfinder.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/PendelinP/NotFinder/releases/download/v0.1.17/NotFinder.dmg
    credit: Philipp Pendelin and the NotFinder contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

NotFinder shows your folders in tabs that you can drag to an edge to split the window into panes. Finder has no view with two folders side by side, and that is the first difference you notice. The second is aimed at people coming from Windows. One setting switches to Explorer's keys, so Return opens, F2 renames, Backspace goes back and cut files can be pasted elsewhere.

- The command palette (⌘P) searches your home folder as you type and forgives typos.
- Filters such as `size:>10mb` or `content:todo` narrow the open folder.
- Flat view puts the files of all subfolders into one sortable list.
- Android phones over USB and SFTP servers open in tabs like any folder.
- Disk Usage draws a folder as a map of rectangles, and Find Duplicates compares files byte by byte.

Copying, moving and renaming can be undone. If a name is taken, you choose to replace, skip or keep both, and a replaced file goes to the Trash. Shell scripts placed in a special folder show up in the right-click menu.

ForkLift connects to more kinds of remote storage, including S3 and WebDAV, while NotFinder stays with SFTP, network shares and the cloud folders already on your Mac.

The app is young, still at 0.1, and its Android, SFTP and trackpad code has had little testing on real hardware. It began as a reworking of the open-source file manager Shuffle. Builds are universal and notarized, need macOS 12 or later, and update themselves when you agree.

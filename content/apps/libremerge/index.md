---
name: "LibreMerge"
summary: "Compares and merges files, folders, tables, images and binaries side by side, using WinMerge's engine in a Qt 6 window."
category: "Developer tools"
tags:
  - diff
  - merge
  - git
  - cross-platform
alternativeTo:
  - winmerge
  - beyond-compare
repository: "https://github.com/iagodpassos/libremerge"
website: "https://github.com/iagodpassos/libremerge"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/iagodpassos/libremerge/blob/main/LICENSE"
download: "https://github.com/iagodpassos/libremerge/releases/latest"
macos: "14.4"
arch: both
notarized: false
freeDownload: true
homebrew: "iagodpassos/tap/libremerge"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/iagodpassos/libremerge"
  - "https://github.com/iagodpassos/libremerge/blob/main/LICENSE"
  - "https://github.com/iagodpassos/libremerge/releases/tag/v1.6.0"
  - "https://github.com/iagodpassos/homebrew-tap/blob/main/Casks/libremerge.rb"
  - "https://winmerge.org/"
  - "https://www.scootersoftware.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/iagodpassos/libremerge/releases/download/v1.6.0/LibreMerge-1.6.0.dmg
    credit: LibreMerge contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

LibreMerge puts two or three files next to each other, marks every difference, and lets you copy changes across or type straight into either pane. Drop files or folders on its window, or call it from Terminal with two or three paths. The comparison code is WinMerge's own engine, carried over from Windows, and the interface is rebuilt in Qt 6 to keep WinMerge's layout, colours and menus.

- Folder comparison runs in the background, two or three ways, with file masks, regular expressions and copy or delete between the sides.
- Zip, 7z and tar archives open as folders, so you can compare an archive with another one or with a plain folder.
- CSV and TSV files compare as grids, images compare pixel blocks with overlay and blink modes, and binaries show as hex dumps.
- Line filters, moved-block detection and syntax colouring for about 50 languages come from WinMerge too.
- It reads WinMerge project files and most of its command-line switches, and works as the merge tool for `git mergetool`.

WinMerge itself runs only on Windows. LibreMerge is the closest Mac equivalent for people who know it, down to the shortcuts. Beyond Compare is a commercial tool that also syncs FTP and cloud folders; LibreMerge stays with local files.

Version 1.6.0 ships one Universal disk image for Apple silicon and Intel that needs macOS 14.4 or later. Older Macs on macOS 12 or 13 can use version 0.9.9. The app is ad-hoc signed and not notarized, so the first launch needs Open from the right-click menu or approval in Privacy & Security. The interface comes in English, Spanish, Catalan, French, German and Brazilian Portuguese. Linux builds are AppImages.

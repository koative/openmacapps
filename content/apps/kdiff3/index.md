---
name: "KDiff3"
summary: "Compares and merges two or three files or folders side by side, marking changes line by line and character by character."
category: "Developer tools"
tags:
  - diff
  - merge
  - files
  - folders
  - cross-platform
alternativeTo: ["beyond-compare", "winmerge"]
repository: "https://invent.kde.org/sdk/kdiff3"
website: "https://apps.kde.org/kdiff3/"
license: "GPL-2.0-or-later"
licenseUrl: "https://invent.kde.org/sdk/kdiff3/-/blob/master/LICENSES/GPL-2.0-or-later.txt"
download: "https://download.kde.org/stable/kdiff3/"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "kdiff3"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://invent.kde.org/sdk/kdiff3"
  - "https://invent.kde.org/sdk/kdiff3/-/blob/master/LICENSES/GPL-2.0-or-later.txt"
  - "https://invent.kde.org/sdk/kdiff3/-/blob/master/README"
  - "https://apps.kde.org/kdiff3/"
  - "https://download.kde.org/stable/kdiff3/"
  - "https://docs.kde.org/trunk_kf6/en/kdiff3/kdiff3/dirmerge.html"
  - "https://www.scootersoftware.com/"
  - "https://winmerge.org/"
assets:
  - path: ./assets/icon.png
    source: https://download.kde.org/stable/kdiff3/kdiff3-1.12.6-macos-arm64.dmg
    credit: KDiff3 contributors, KDE
    license: GPL-2.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

KDiff3 opens two or three text files side by side and marks each changed line, then the exact characters that differ inside it. White-space changes get their own colour, so a re-indented block does not hide a real edit.

Merging happens in a pane below the inputs. When you give it a common ancestor as the first file, KDiff3 takes every change made on only one side by itself and stops at the conflicts. For each conflict you pick the lines from A, B or C, in any order, and can type over the result before saving. Git and other version control tools can call it as their merge tool.

Folders work the same way. KDiff3 reads two or three folders recursively, colours each file by whether it is newer, older or missing, and proposes a copy, delete or merge for every item. You can change those choices and simulate the run, which lists each action without touching a file.

Beyond Compare covers files and folders on a Mac too, and adds image, table and FTP or cloud comparison, but it is commercial software. WinMerge has no Mac version at all; KDiff3 gives you its two and three-way file and folder merges on macOS.

KDE publishes separate disk images for Apple silicon and Intel on download.kde.org. Both are signed by K Desktop Environment e.V. and notarized, and both need macOS 13 or later. Binary comparison is switched off for now because of stability problems, so KDiff3 is for text.

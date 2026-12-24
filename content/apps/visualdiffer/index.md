---
name: "VisualDiffer"
summary: "Compares two folders or files side by side, highlighting added, changed and missing items, with filters and a visdiff command."
category: "Developer tools"
tags:
  - diff
  - files
  - folders
  - native
alternativeTo: ["beyond-compare", "winmerge"]
repository: https://github.com/visualdiffer/visualdiffer
website: https://visualdiffer.com
license: "GPL-3.0"
licenseUrl: https://github.com/visualdiffer/visualdiffer/blob/main/LICENSE
download: https://github.com/visualdiffer/visualdiffer/releases/latest
macos: "13.5"
notarized: true
homebrew: "visualdiffer"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/visualdiffer/visualdiffer
  - https://github.com/visualdiffer/visualdiffer/blob/main/LICENSE
  - https://github.com/visualdiffer/visualdiffer/releases
  - https://visualdiffer.com
assets:
  - path: ./assets/icon.png
    source: https://github.com/visualdiffer/visualdiffer/blob/main/images/vd.iconset/icon_512x512.png
    credit: "VisualDiffer contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Drag two folders into a VisualDiffer window to see which files are added, modified, or missing on either side. Released under GPL-3.0, it offers an open-source macOS option alongside tools like Beyond Compare.

- Opens pairs of files to compare content changes line by line for supported file types.
- Filters out version control folders, backups, and temporary files such as .git, .svn, .zip, and .DS_Store.
- Starts comparisons from Terminal through the bundled visdiff command-line tool.
- Accepts automation commands from AppleScript so your own scripts can drive comparisons.

Because the app is sandboxed, it can only access files and folders you explicitly grant, and visdiff is not added to your PATH automatically. Create a symlink from `/Applications/VisualDiffer.app/Contents/Helpers/visdiff` to `/usr/local/bin/visdiff` if you want to run it from the shell. You can also install the app with `brew install visualdiffer`.

VisualDiffer requires macOS 13.5 or later, is notarized, and checks for updates automatically each time it launches. The current app is a from-scratch Swift rewrite of the older Objective-C app, and the project warns that regressions or new bugs are possible.

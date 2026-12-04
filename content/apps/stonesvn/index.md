---
name: "StoneSVN"
summary: "Reviews Subversion working copies, picks files or hunks to commit, and stashes unfinished changes."
category: "Developer tools"
tags:
  - version-control
  - svn
  - diff
  - code-review
  - cross-platform
repository: "https://github.com/firzen/StoneSVN"
website: "https://stonesvn.github.io"
license: "MIT"
licenseUrl: "https://github.com/firzen/StoneSVN/blob/main/LICENSE"
download: "https://github.com/firzen/StoneSVN/releases/latest"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/firzen/StoneSVN"
  - "https://github.com/firzen/StoneSVN/blob/main/LICENSE"
  - "https://github.com/firzen/StoneSVN/releases/tag/v1.5.0"
  - "https://stonesvn.github.io"
  - "https://github.com/wustites/OrcaSVN"
assets:
  - path: ./assets/icon.png
    source: https://github.com/firzen/StoneSVN/blob/main/src-tauri/icons/icon.icns
    credit: VoidOrca
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

StoneSVN gives Subversion working copies a desktop window built around one routine: see what changed, read the diffs, choose what goes into the commit. Add a local copy or check out a remote one from the project sidebar, then filter files by changed, unversioned, conflicted or missing.

Commit scope is explicit. You tick files or folders, include their contents, or Shift-select a range, and the selection and message survive a detour into a diff. Several working copies sit in a sidebar you can reorder, each keeping its own draft for the session.

- Stashes save whole files or selected text hunks locally and restore them later, and patches can be copied or exported.
- History shows a commit timeline, file history and the diff of any revision, with image previews.
- Properties, both standard SVN ones and custom text ones, can be edited in place.
- Global ignore rules with `*`, `?` and `**` hide matching files in every working copy.

There are limits. Branch switching, general merging and line-by-line blame still need another client or the command line. Stashes do not interoperate with SVN's own shelves.

Installers bundle the SVN command-line tools, and a setting can point at another copy. StoneSVN is a fork of OrcaSVN built with Tauri, Rust and Vue, and its interface comes in English, Simplified and Traditional Chinese, Japanese and Korean.

Separate disk images serve Apple silicon and Intel and declare macOS 10.13 or later. They are ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy and Security settings.

---
name: "FoldGit"
summary: "Manages every Git repository and worktree in one sidebar on macOS, with diffs, staging and commits."
category: "Developer tools"
tags:
  - git
  - developer-utilities
  - native
alternativeTo:
  - fork
  - tower
repository: "https://github.com/dufu1991/foldgit"
website: "https://foldgit.com"
license: "MIT"
licenseUrl: "https://github.com/dufu1991/foldgit/blob/main/LICENSE"
download: "https://github.com/dufu1991/foldgit/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/dufu1991/foldgit"
  - "https://github.com/dufu1991/foldgit/blob/main/LICENSE"
  - "https://github.com/dufu1991/foldgit/releases/tag/v0.5.0"
  - "https://foldgit.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dufu1991/foldgit/releases/download/v0.5.0/FoldGit-macOS-arm64.dmg
    credit: FoldGit contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Press `⌘P` and enter a filename with a line number to jump straight into code, then switch between diffs and documentation in one window. FoldGit keeps your repositories and linked worktrees in a single sidebar, grouping folders without moving them on disk.

You can review unified or side-by-side diffs, ignore whitespace, mark files reviewed, and trace a line across file renames. Commit actions start off on new installs until you enable them. Unlike Fork, FoldGit is open source under the MIT license.

- Stage or unstage files, hunks, or selected lines, resolve conflicts block by block, and rescue commits from the reflog.
- Preview Markdown with a heading outline, zoom Mermaid diagrams by pinching or scrolling, and view past document versions with their original images.
- Create, lock, move, clean up, or merge worktrees, and handle branches, tags, stashes, and automatic fetch.
- Search tracked files with `⌥⇧⌘F`, open commands with `⌘K`, preview SVG diffs, and keep separate tabs for Git View and Source View.

FoldGit needs an Apple Silicon Mac on macOS 26 or later, plus Git. Because it lacks Developer ID notarization, macOS may block the first launch until you allow it in Privacy and Security or clear quarantine in Terminal. Markdown previews can load HTTPS images, and Sparkle checks signed update feeds.

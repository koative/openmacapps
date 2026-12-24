---
name: "Grove"
summary: "Lists Git worktrees across your projects with each branch, path, local changes, diffs, and branch controls."
category: "Developer tools"
tags:
  - git
  - version-control
  - worktrees
  - coding-agents
repository: "https://github.com/codeacme17/grove"
website: "https://github.com/codeacme17/grove"
license: "Apache-2.0"
licenseUrl: "https://github.com/codeacme17/grove/blob/dev/LICENSE"
download: "https://github.com/codeacme17/grove/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/codeacme17/grove"
  - "https://github.com/codeacme17/grove/blob/dev/LICENSE"
  - "https://github.com/codeacme17/grove/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/codeacme17/grove/releases/download/v0.1.1/Grove-0.1.1-macOS-universal.dmg"
    credit: "Grove contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Track Git worktrees across multiple projects in one window instead of searching folders and terminals. Select a repository or any of its worktrees when adding a project, and Grove discovers the rest automatically. You can keep projects in a sidebar or as tabs across the top, inspect diffs, pull updates, switch branches, and copy worktree paths. It also creates worktrees from an existing or new local branch and removes them with confirmation and checks that protect local changes.

Worktree lists, changed-file counts, and diffs refresh automatically whenever files or Git metadata change. Pull success and failure appear in dismissible toasts, and copying a worktree path shows a toast.

Grove requires macOS 14 or later and Git installed on your Mac. The universal build targets both Apple silicon and Intel Macs and ships as a disk image, a ZIP archive, and a SHA256SUMS file you can check with shasum. Both the app and disk image are Developer ID signed, notarized by Apple with stapled tickets, and pass Gatekeeper assessment. Release validation did not have an Intel Mac or a fresh macOS 14 install available for runtime testing.

If you prefer to build from source, you need a Swift 6 toolchain and Git. The project is released under the Apache 2.0 license.

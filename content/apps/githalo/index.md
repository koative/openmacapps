---
name: "GitHalo"
summary: "Shows many Git repositories in one window, finds nested ones and searches commits across all of them."
category: "Developer tools"
tags:
  - "git"
  - "git-client"
  - "version-control"
  - "worktrees"
  - "cross-platform"
alternativeTo:
  - "fork"
  - "gitkraken"
  - "tower"
repository: "https://github.com/chobitsX/githalo"
website: "https://githalo.dev/"
license: "Apache-2.0"
licenseUrl: "https://github.com/chobitsX/githalo/blob/main/LICENSE"
download: "https://github.com/chobitsX/githalo/releases/latest"
homebrew: "githalo"
freeDownload: true
macos: "13"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/chobitsX/githalo"
  - "https://github.com/chobitsX/githalo/releases/tag/v0.10.13"
  - "https://githalo.dev/"
  - "https://github.com/chobitsX/githalo/blob/main/README.md"
  - "https://github.com/chobitsX/githalo/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/chobitsX/githalo/releases/download/v0.10.13/GitHalo-0.10.13-macos-arm64.dmg", "credit": "GitHalo contributors", "license": "Apache-2.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Drag a project folder into GitHalo and it looks for other Git repositories inside, then asks which ones to track. The sidebar lists them under their parent with the number of commits to pull and push, and one command fetches the whole group. No submodule setup is needed.

Search is the other half of that idea. Type a word, a hash or an author and results come back from every repository in the group, so a fix that touched three services shows up in one list. Opening a result leaves your current branch alone.

- Single hunks can be staged, unstaged or reverted from the diff, including in a full-file view.
- Images compare side by side or with a draggable divider.
- Interactive rebase, a three-way conflict editor, stashes and linked worktrees are built in.
- A small code editor opens project files with blame and change markers in the margin.
- Tabs remember their filters, selected commit and unfinished message.

GitHalo runs the Git already on your Mac, so SSH keys, signing and hooks behave as they do in Terminal. Fork and Tower also handle several repositories, but neither discovers nested ones or searches commits across them.

The interface comes in English and Simplified Chinese. Releases arrive often, sometimes several in a day, and the app checks for new ones every hour in the background. Version 0.10.13 has separate disk images for Apple silicon and Intel, both signed and notarized, and needs macOS 13 or later. Windows and Ubuntu builds are on the same release page.

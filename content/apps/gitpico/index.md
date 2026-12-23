---
name: "GitPico"
summary: "Stages single lines, draws the commit graph and resolves conflicts in a SwiftUI Git client for macOS 26."
category: "Developer tools"
tags:
  - "git"
  - "git-client"
  - "version-control"
  - "worktrees"
  - "source-available"
alternativeTo:
  - "fork"
  - "tower"
  - "sourcetree"
repository: "https://github.com/WillSuo-Github/GitPico"
website: "https://github.com/WillSuo-Github/GitPico"
license: "PolyForm-Shield-1.0.0"
sourceAvailability: "source-available"
licenseNotes: "PolyForm Shield allows free use, including at work, but forbids using the code to offer a product that competes with GitPico."
licenseUrl: "https://github.com/WillSuo-Github/GitPico/blob/main/LICENSE"
download: "https://github.com/WillSuo-Github/GitPico/releases/latest"
freeDownload: true
macos: "26"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/WillSuo-Github/GitPico"
  - "https://github.com/WillSuo-Github/GitPico/releases/tag/build-20261218154914"
  - "https://github.com/WillSuo-Github/GitPico/blob/main/README.md"
  - "https://github.com/WillSuo-Github/GitPico/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/WillSuo-Github/GitPico/releases/download/build-20261218154914/GitPico-20261218154914.zip", "credit": "GitPico contributors", "license": "PolyForm-Shield-1.0.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Open a repository in GitPico and Working Copy lists what changed, with diffs side by side or in one column. You can stage a file, a hunk or a few selected lines, write the message and commit with Command-Return.

History draws the branches as a graph and filters by author, date, path or message. From there you can compare two commits, follow a renamed file, read blame or bring back an old version of a file.

- Interactive rebase reorders and edits commits, and a conflict editor shows both sources beside an editable result.
- Undo covers many history operations, and local changes can be restored from backups GitPico keeps.
- Worktrees, submodules, stashes, Git LFS and classic Git Flow have their own tools.
- Repositories can be grouped, marked as favorites and opened in window tabs.
- GitHub and GitLab sign-in or an HTTPS token is kept in the Keychain, and SSH uses your existing keys.

Fork and Tower cover similar ground with longer track records and support for older systems. GitPico is written for macOS 26 only and is under active development, with builds named by date instead of version numbers.

An optional button drafts commit messages through a coding CLI you have installed, such as Codex or Claude Code. It sends the selected diff to that service and never commits by itself.

The app relies on Apple's Git, so Command Line Tools must be installed. The build is universal, signed and notarized. Its source is public, but the license is source-available, not open source, because it rules out competing products.

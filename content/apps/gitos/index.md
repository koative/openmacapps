---
name: "GitOS"
summary: "Commits, pushes and reviews Git changes, switching between GitHub accounts by folder or repository."
category: "Developer tools"
tags:
  - git-client
  - git
  - github
  - version-control
alternativeTo:
  - sourcetree
repository: "https://github.com/Dhunu/gitOS"
website: "https://gitos.angelsaikia.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/Dhunu/gitOS/blob/main/LICENSE"
download: "https://github.com/Dhunu/gitOS/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "dhunu/tap/gitos"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Dhunu/gitOS"
  - "https://github.com/Dhunu/gitOS/blob/main/LICENSE"
  - "https://github.com/Dhunu/gitOS/releases/tag/v0.6.1"
  - "https://github.com/Dhunu/homebrew-tap/blob/main/Casks/gitos.rb"
  - "https://gitos.angelsaikia.com"
  - "https://www.sourcetreeapp.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Dhunu/gitOS/blob/main/Resources/AppIcon.icns
    credit: Dhunu
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

GitOS shows your local repositories with their changes, history and branches, in the manner of GitHub Desktop. You stage, commit, pull and push from the window, and it calls the git already installed on your Mac to do the work.

The reason it exists is accounts. Add each of your GitHub accounts in Settings, then tie an account to a folder or to a single repository. When you work in that place, GitOS uses that account for sign-in and pushes, so a work repository never goes out under your personal login.

Sign-in uses GitHub's device flow with a client ID built into the app. You can paste the ID of your own OAuth app instead. If an organisation has not approved GitOS, its private repositories show as not found, and adding a personal access token gets around that.

Tabs cover diffs, a conflict editor, commits, pull requests, issues and stashes, and a focus mode gives one pane the whole window. Commit messages and pull request descriptions can be drafted by the Claude Code or Codex CLI you already use, or by an Anthropic API key. An optional `gitos` command opens a repository from Terminal and, once you allow it, acts as a credential helper so other git tools use the same account. Switching happens through per-command flags, so `~/.gitconfig` stays untouched.

Sourcetree also gives Git a graphical interface on the Mac and handles more than one hosting service. GitOS is narrower and centres on GitHub, with per-folder account switching as its main feature.

It needs macOS 26 or later on Apple silicon, plus git, which `xcode-select --install` provides. The disk image is not notarized, so the first launch has to be approved under Open Anyway in Privacy and Security settings. A cask in the developer's own Homebrew tap installs the same build.

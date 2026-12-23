---
name: "Tawny"
summary: "Watches all your local Git repositories from the menu bar and commits, pulls or pushes in a click."
category: "Developer tools"
tags:
  - "git"
  - "git-client"
  - "menu-bar"
  - "github"
  - "version-control"
repository: "https://github.com/YuLiangGoh/tawny"
website: "https://github.com/YuLiangGoh/tawny"
license: "MIT"
licenseUrl: "https://github.com/YuLiangGoh/tawny/blob/main/LICENSE"
download: "https://github.com/YuLiangGoh/tawny/releases/latest"
freeDownload: true
macos: "15"
arch: "both"
notarized: true
homebrew: "yulianggoh/tap/tawny"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/YuLiangGoh/tawny"
  - "https://github.com/YuLiangGoh/tawny/releases/tag/v1.0.0"
  - "https://github.com/YuLiangGoh/tawny/blob/main/README.md"
  - "https://github.com/YuLiangGoh/tawny/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/YuLiangGoh/tawny/blob/main/Tawny/Assets.xcassets/AppIcon.appiconset/icon_512.png", "credit": "Tawny contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

An owl in the menu bar tells you whether any of your repositories needs attention. Click it, or press Option-Command-G, and Tawny lists them all: problems first, then unfinished work, then the quiet ones.

Expand a repository to see its changed files. Pick the ones you want, read the diff beside the list, write a message and commit. Pull and push sit in the same place. Add projects one at a time or scan a whole folder of code.

- A graph window shows the complete history, with branch filters and search.
- Branches can be created, switched and merged, and stashes saved and restored.
- When a merge conflicts, you can keep your side or theirs. There is no merge editor, so finer work belongs in your own.
- Pull request status, with checks and reviews, comes from GitHub or GitLab once you turn it on.
- A guided setup repairs SSH keys and backs up your SSH configuration first.

Commit message suggestions are off by default. They can come from Apple's on-device model on macOS 26, or from Claude with your own API key, which sends the change to Anthropic. Tawny never commits by itself.

It is a companion to an editor or a full Git client, useful when you juggle a dozen small projects. It runs the Git already on your Mac, so hooks and credentials behave as they do in Terminal, and it fetches every 15 minutes unless you change that.

Tawny is universal, signed and notarized, and needs macOS 15 or later. The app used to be called Hoot.

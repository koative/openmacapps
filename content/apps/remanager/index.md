---
name: "reManager"
summary: "Installs and manages community mods on reMarkable tablets over SSH, with backups, file transfer and a terminal."
category: "Utilities"
tags: ["mods", "ssh", "backup", "file-transfer", "cross-platform"]
repository: "https://github.com/rmitchellscott/reManager"
website: "https://remanager.io"
license: "GPL-3.0"
licenseUrl: "https://github.com/rmitchellscott/reManager/blob/main/LICENSE"
download: "https://github.com/rmitchellscott/reManager/releases"
arch: both
homebrew: "remanager"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/rmitchellscott/reManager", "https://github.com/rmitchellscott/reManager/blob/main/LICENSE", "https://github.com/rmitchellscott/reManager/releases"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/rmitchellscott/reManager/blob/main/build/appicon.png", "credit": "Mitchell Scott", "license": "GPL-3.0; upstream project asset, trademarks retained"}]
---

Connect to one or more reMarkable tablets over SSH to browse, install, upgrade, and remove community mods from the Vellum package index. You can save credentials with a password, SSH key, or SSH agent, and reManager resolves mod dependencies automatically. It also imports PDFs, EPUBs, and rmdocs into your library, sets PNG sleep screens, and edits system configuration files with syntax highlighting.

The app changes software on the tablet itself, and it does not maintain the mods it installs. Packaging bugs go to the Vellum repository, while bugs in individual mods belong to their upstream projects. It also relies on network access to reach the tablet over SSH and fetch package data from the Vellum index.

Beyond packages, the app includes an interactive terminal, a filesystem browser for transferring files both ways, and backups and restores for your document library and configuration. You can view, install, and switch between reMarkable OS versions, toggle automatic updates, set the system timezone, and run guided recovery after an OS update. Status checks offer one-click fixes.

The Mac release is a universal binary for Intel and Apple silicon, licensed under GPL-3.0. It is available from GitHub releases, Homebrew, and the Mac App Store, with builds also published for Linux, Windows, iOS, and Android.

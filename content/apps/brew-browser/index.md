---
name: 'Brew Browser'
summary: 'A desktop app for browsing, searching, installing and upgrading Homebrew formulae and casks.'
category: 'Developer tools'
tags:
  - homebrew
  - package-manager
  - updates
  - cross-platform
repository: https://github.com/msitarzewski/brew-browser
website: https://brew-browser.zerologic.com
license: MIT
licenseUrl: https://github.com/msitarzewski/brew-browser/blob/main/LICENSE
download: https://github.com/msitarzewski/brew-browser/releases
arch: both
macos: "13"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/msitarzewski/brew-browser
  - https://github.com/msitarzewski/brew-browser/blob/main/LICENSE
  - https://github.com/msitarzewski/brew-browser/releases
  - https://brew-browser.zerologic.com
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/msitarzewski/brew-browser/main/src-tauri/icons/icon.png
    credit: 'Michael Sitarzewski (Brew Browser)'
    license: 'MIT repository asset; Brew Browser name and icon retained by the project'
---

Search, install, upgrade, and pin Homebrew formulae and casks in a window instead of typing every `brew` command. Actions call your real `brew` CLI and stream live output into an Activity drawer. Dashboard summarizes updates and storage usage and includes one-click buttons to run `brew doctor` and clean up the cache. Library filters and pins installed packages, while Discover searches a bundled catalog.

Snapshots save and restore Brewfiles via `brew bundle`, and Services controls `brew services`. Bundles grade package stacks against your RAM, architecture, GPU, and disk. Trending pulls Homebrew's published install analytics. When a bulk upgrade partly fails, the app lists each package that could not upgrade automatically with a Run in Terminal button and refreshes automatically afterward.

Two signed, notarized macOS builds cover Apple silicon and Intel: a Tauri app for macOS 13 or later (also on Linux) and a SwiftUI app for macOS 26. Installing from the developer's Homebrew tap on Homebrew 6.0 or later requires running `brew trust msitarzewski/brew-browser` first.

There is no telemetry and no account requirement. Network calls are gated in Settings: Trending fetches `formulae.brew.sh`, catalog auto-refresh starts off, and cask homepage icon probes are sandboxed. Optional `brew vulns` CVE scanning, GitHub stats, and GitHub OAuth sign-in (tokens stay in macOS Keychain) are off by default.

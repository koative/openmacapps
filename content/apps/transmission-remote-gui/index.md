---
name: Transmission Remote GUI
summary: A SwiftUI client that manages a local or remote Transmission BitTorrent daemon over its RPC interface.
category: Internet
tags:
  - bittorrent
  - downloads
  - remote-control
  - network
repository: https://github.com/epaxpax/transmission-remote-gui
website: https://epaxpax.github.io/transmission-remote-gui/
license: MIT
licenseUrl: https://github.com/epaxpax/transmission-remote-gui/blob/main/LICENSE
download: https://github.com/epaxpax/transmission-remote-gui/releases
macos: "14"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/epaxpax/transmission-remote-gui
  - https://github.com/epaxpax/transmission-remote-gui/blob/main/LICENSE
  - https://github.com/epaxpax/transmission-remote-gui/releases
  - https://epaxpax.github.io/transmission-remote-gui/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/epaxpax/transmission-remote-gui/main/docs/icon.png
    credit: Viktor Falcsik
    license: MIT repository asset
---

Connect to a local or remote Transmission BitTorrent daemon over its classic RPC interface to manage downloads from a Mac window. Transmission Remote GUI is a clean-room Swift rewrite modeled on transgui, supporting multiple servers with Keychain-stored passwords, HTTP or HTTPS, and optional mTLS client certificates.

You can filter torrents by status, tracker, folder, or label, reorder the daemon queue, and batch-edit properties across a selection. The Details panel shows files as a folder tree, sortable peers, and trackers, while torrent rules apply ratio, idle, speed, or label actions after a dry-run preview.

- Adds downloads from magnet links, URLs, dropped torrent files, RSS auto-download rules, or a local watch folder that skips files over 10 MB.
- Enables sequential streaming downloads on Transmission 4.1 and newer, alongside Turtle mode and a day-and-time bandwidth scheduler.
- Maps remote folders to mounted shares for Show in Finder and hides the Dock icon when running from the menu bar.

The app runs on macOS 14 or later on Apple silicon or Intel as a universal binary, and builds with Swift 6 Command Line Tools. Releases are ad-hoc signed rather than notarized; the Homebrew cask strips quarantine so it opens without a Gatekeeper prompt. Peer country flags use a bundled offline table. A daily GitHub update check runs by default, while anonymous GoatCounter usage stats stay off unless you enable them.

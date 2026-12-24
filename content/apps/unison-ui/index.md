---
name: "Unison UI"
summary: "Syncs two folders through Unison with sync profiles and conflict review, locally or over SSH, in a macOS app."
category: "Utilities"
tags:
  - file-sync
  - sync
  - backup
  - ssh
alternativeTo:
  - google-drive
  - icloud-drive
repository: "https://github.com/bcourbage/unison-ui-mac"
website: "https://bcourbage.github.io/unison-ui-mac/"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/bcourbage/unison-ui-mac/blob/main/LICENSE"
download: "https://github.com/bcourbage/unison-ui-mac/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/bcourbage/unison-ui-mac"
  - "https://github.com/bcourbage/unison-ui-mac/blob/main/LICENSE"
  - "https://github.com/bcourbage/unison-ui-mac/releases/latest"
  - "https://bcourbage.github.io/unison-ui-mac/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/bcourbage/unison-ui-mac/releases/download/v1.0.0/unison-ui-mac-1.0.0.app.zip"
    credit: "Bruno Courbage"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
---

Review every proposed file change and conflict in a window before syncing two folders. Unison UI wraps the Unison File Synchronizer in a Swift and AppKit interface for two-way sync between local folders and remote machines over SSH. Unlike Google Drive, it syncs directly between the paths you configure instead of relying on a vendor's cloud storage.

A profile picker and editor let you organize, duplicate, hide, or trash sync profiles and edit ignore rules directly. During reconciliation, you can switch between flat and nested views, inspect unified diffs, and override any item to flip, skip, merge, or force older or newer. Recovery tools handle interrupted archives with one-click orphan cleanup or a full archive reset.

The app embeds Unison 2.54.0, so you do not need a separate local CLI install, and running `unison <profile>` opens that profile for review. You can also pass `-ui text` for scripts. For SSH profiles, the remote machine must run Unison 2.52.0 or later to match the wire protocol.

Unison UI requires macOS 15 or later on Apple silicon and is distributed as a Developer ID signed, notarized release or through Homebrew. Built-in Sparkle updates pull from a signed feed and can include an optional, anonymous system profile. Report UI bugs to this repository rather than upstream Unison.

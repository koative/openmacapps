---
name: "Vorta"
summary: "A desktop backup app for BorgBackup with encrypted, deduplicated archives, schedules and file restore."
category: "Utilities"
tags:
  - backup
  - encryption
  - storage
  - cross-platform
alternativeTo:
  - backblaze
  - time-machine
repository: https://github.com/borgbase/vorta
website: https://vorta.borgbase.com
license: "GPL-3.0"
licenseUrl: https://github.com/borgbase/vorta/blob/master/LICENSE.txt
download: https://vorta.borgbase.com/install/macos/
homebrew: "vorta"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/borgbase/vorta
  - https://github.com/borgbase/vorta/blob/master/LICENSE.txt
  - https://vorta.borgbase.com/install/macos/
  - https://github.com/borgbase/vorta/releases
  - https://github.com/borgbase/vorta/blob/master/.github/workflows/build-macos.yml
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/borgbase/vorta/master/package/icon.icns
    credit: "Vorta contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Pair your source folders with a destination and a schedule to run encrypted, compressed, and deduplicated backups through BorgBackup. Vorta organizes those settings into profiles, runs on macOS and Linux, and lets you browse point-in-time archives and restore single files from one window. Unlike Backblaze, it does not come with its own storage service, so you choose where the backups go.

Vorta is a desktop client for BorgBackup, so your archives use Borg's format. There is no Windows version.

On macOS, GitHub releases provide separate disk images for Apple silicon and Intel Macs, and the README also links to a Homebrew cask. Developers can run the latest version directly with `uvx` instead of cloning the repository.

Vorta is licensed under GPL-3.0. Backups go wherever you point the repository: a local or external drive, your own server, or BorgBase, a paid hosting service for Borg backups.

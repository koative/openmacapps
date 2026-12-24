---
name: "Configgy"
summary: "Backs up and restores Zen Browser, Claude Code, and chosen folders as dated zips in a cloud folder."
category: "Utilities"
tags:
  - backup
  - sync
  - cloud-storage
  - menu-bar
repository: "https://github.com/rocavence/Configgy-app"
website: "https://configgy.rocavence.com"
license: "CC-BY-NC-SA-4.0"
sourceAvailability: "source-available"
licenseNotes: "CC BY-NC-SA 4.0, a Creative Commons licence written for content rather than software. You may use, share and adapt the code for noncommercial purposes if you give credit and license your adaptations under the same terms. Commercial use is not allowed."
licenseUrl: "https://github.com/rocavence/Configgy-app/blob/main/LICENSE"
download: "https://github.com/rocavence/Configgy-app/releases/latest"
macos: "14"
notarized: false
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/rocavence/Configgy-app"
  - "https://github.com/rocavence/Configgy-app/blob/main/LICENSE"
  - "https://github.com/rocavence/Configgy-app/releases"
  - "https://configgy.rocavence.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/rocavence/Configgy-app/main/Configgy/Resources/Assets.xcassets/AppIcon.appiconset/icon_256.png"
    credit: "rocavence"
    license: "CC-BY-NC-SA-4.0; upstream app icon, trademarks retained"
---

Save Zen Browser profiles, Claude Code configs, and chosen folders as dated zips in Dropbox, iCloud Drive, Google Drive, or any folder you pick. Zen Browser backs up automatically when you quit it after changes, while Claude Code and custom folders back up on demand. A built-in command line supports backups, previews, restores, and secret scans.

The release zip is self-signed and not notarized by Apple, so the first launch needs right-click and Open or quarantine removal. Installing through Homebrew handles that step. Configgy requires macOS 14 or later, may need Full Disk Access for your backup folder, and uses a noncommercial CC BY-NC-SA 4.0 license.

Every target uses an explicit allowlist, and a shared filter blocks logins, tokens, keys, cookies, saved passwords, session dumps, and virtual environments. A scan finds older backups containing secrets so you can remove those files or delete the backup. Zips are built and tested locally before moving into the cloud folder under a temporary name. Retention keeps 10 snapshots per target per Mac by default without deleting another Mac's backups.

Restores preview every change first and save a checked backup of current files. Folder targets write only inside their relative home paths, and Zen is never closed without asking. Logs go to `~/Library/Logs/Configgy/configgy.log`, and the app checks daily for updates.

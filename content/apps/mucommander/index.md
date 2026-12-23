---
name: "muCommander"
summary: "A dual-pane file manager with keyboard-driven copying, archive browsing and remote file systems."
category: "Utilities"
tags:
  - files
  - file-manager
  - cross-platform
alternativeTo:
  - total-commander
  - directory-opus
  - forklift
  - finder
repository: https://github.com/mucommander/mucommander
website: https://www.mucommander.com
license: "GPL-3.0"
licenseUrl: https://github.com/mucommander/mucommander/blob/master/LICENSE
download: https://github.com/mucommander/mucommander/releases/latest
arch: both
freeDownload: true
homebrew: "mucommander"
featured: false
added: '2026-10-17'
verified: "2026-11-08"
icon: ./assets/icon.png
sources:
  - https://github.com/mucommander/mucommander
  - https://github.com/mucommander/mucommander/blob/master/LICENSE
  - https://github.com/mucommander/mucommander/releases/latest
  - https://formulae.brew.sh/cask/mucommander
  - https://raw.githubusercontent.com/mucommander/mucommander/master/README.md
  - https://www.mucommander.com
  - https://github.com/mucommander/mucommander/releases/tag/1.6.2-1
  - https://www.ghisler.com/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/mucommander/mucommander/master/package/osx/icon.icns
    credit: "muCommander contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

muCommander shows two folders side by side, and you copy, move or rename files from one pane to the other from the keyboard. Every shortcut can be reassigned, and each pane holds several tabs.

The same panes open far more than local disks. Through its virtual file system muCommander browses:

- FTP, SFTP, SMB, NFS and HTTP servers
- Amazon S3 buckets and Hadoop HDFS
- Dropbox and Google Drive accounts
- Bonjour services on the local network
- Archives opened like folders: ZIP, 7z, RAR, TAR, BZip2, GZip, ISO/NRG, AR/Deb and LST

Saved passwords go into a credentials manager, and bookmarks work across all of these locations. Batch rename handles a whole selection at once. Checksums can be calculated for selected files, and files can be emailed straight from the panes.

The app is written in Java and runs on macOS, Windows, Linux and any other system with Java support. That sets it apart from Total Commander, whose two-panel layout it shares but which runs only on Windows. Toolbars, themes and the interface language are configurable.

The macOS downloads are separate DMGs for Apple silicon and Intel. A third, architecture-neutral DMG is for macOS 10.15 Catalina and older.

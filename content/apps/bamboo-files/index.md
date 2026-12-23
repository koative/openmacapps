---
name: "Bamboo Files"
summary: "Browses local folders, network shares, SFTP and S3 servers and Android phones in one or two panes."
category: "Utilities"
tags:
  - file-manager
  - files
  - sftp
  - cloud-storage
  - android
  - disk-usage
alternativeTo:
  - finder
  - forklift
  - total-commander
repository: "https://github.com/TursiThePanda/bamboo-files"
website: "https://red-panda.cz/bamboo/"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/TursiThePanda/bamboo-files/blob/main/LICENSE"
download: "https://github.com/TursiThePanda/bamboo-files/releases/latest"
freeDownload: true
macos: "26"
arch: apple-silicon
notarized: false
homebrew: "tursithepanda/tap/bamboo-files"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/TursiThePanda/bamboo-files"
  - "https://github.com/TursiThePanda/bamboo-files/blob/main/LICENSE"
  - "https://github.com/TursiThePanda/bamboo-files/releases/tag/v0.9.3"
  - "https://github.com/TursiThePanda/bamboo-files/blob/main/docs/help/README.md"
  - "https://red-panda.cz/bamboo/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/TursiThePanda/bamboo-files/releases/download/v0.9.3/Bamboo-Files-0.9.3.dmg"
    credit: "David Urban"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Bamboo Files opens folders in one pane or two, each with tabs, and the keys follow Windows: Return opens, Backspace goes up, F2 renames. With two panes, F5 copies to the other side and F6 moves. You can type a path or an address such as `sftp://` straight into the path bar.

Servers are its main difference from Finder. SMB, NFS and WebDAV shares stay in the sidebar and are mounted again after sleep or a network change. SFTP, FTP and S3 storage, which Finder cannot open at all or only partly, behave like folders. Open a file from one of them in any app, save it, and Bamboo Files uploads the new version.

- Copies run in a queue you can pause, and conflicts show both files side by side.
- Batch rename previews every new name first.
- An inspector covers permissions, checksums, photo data and older Time Machine versions.
- Archives can be made as ZIP, 7z or tar, with a password, and RAR can be extracted.
- An Android phone on USB appears without extra drivers.
- A space map shows what fills a folder or disk.

ForkLift connects to a similar range of servers in a more Mac-like layout, and Total Commander has the same two-pane keys but runs on Windows. Bamboo Files sits between them, and it can also take over from Finder when other apps reveal a file.

It needs macOS 26 or later on Apple silicon. The build carries the author's own signature, not an Apple one, and is not notarized, so the first launch needs Open Anyway in Privacy & Security. Later updates install themselves. Version 0.9.3 is still short of 1.0.

---
name: "7-Zip for macOS"
summary: "Opens archives like folders so you can look inside, edit and extract, using the 7-Zip engine."
category: "Utilities"
tags:
  - archive
  - compression
  - encryption
  - finder
  - files
alternativeTo:
  - the-unarchiver
  - winzip
  - winrar
repository: "https://github.com/marekkijo/7zip-mac"
website: "https://github.com/marekkijo/7zip-mac"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/marekkijo/7zip-mac/blob/main/LICENSE"
download: "https://github.com/marekkijo/7zip-mac/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
homebrew: "marekkijo/tap/7zip"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/marekkijo/7zip-mac"
  - "https://github.com/marekkijo/7zip-mac/blob/main/LICENSE"
  - "https://github.com/marekkijo/7zip-mac/releases/tag/v1.0.8"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/marekkijo/7zip-mac/releases/download/v1.0.8/7-Zip-1.0.8.dmg"
    credit: "Marek Kijo"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Double-click an archive and it opens in a window like a folder, with sizes, dates, checksums and compression method in columns. Nothing is unpacked until you ask. Drag files out to Finder, drag new ones in, rename or delete entries, or press Space for Quick Look. If you open a file from the archive and save it in its own app, 7-Zip offers to write the change back.

This is an unofficial Mac counterpart to the 7-Zip File Manager on Windows. Its author is not connected to 7-Zip's developer, Igor Pavlov, but his `7zz` program does the compression.

- Adding to an archive offers format, level, dictionary size, split volumes and AES-256 encryption.
- A submenu in Finder's right-click menu extracts, compresses and calculates checksums.
- It reads 7z, ZIP, RAR, tar, ISO, DMG, CAB, MSI, DEB, RPM and many more.
- RAR archives can be opened and extracted but not created, and read-only formats such as ISO are marked.

The Unarchiver unpacks an archive as soon as you open it and cannot make new ones. WinZip and WinRAR do create archives, but as paid products; this app is free and creates 7z files as well as ZIP.

A setup screen helps you turn on the Finder menu and choose which file types open in the app. It makes no network connections. You update by hand or through Homebrew, whose cask installs a Lite variant that uses separately installed copies of the engine. Each release has many disk images. They differ only in the style of the document icons and in Full or Lite.

Version 1.0.8 is notarized and runs on Apple silicon Macs with macOS 14 or later.

---
name: "Lokii"
summary: "Finds files by name across local, external and network drives as you type, from an in-memory index kept current by FSEvents."
category: "Utilities"
tags:
  - search
  - files
  - finder
  - keyboard-shortcuts
alternativeTo:
  - everything
  - spotlight
repository: "https://github.com/huangy7/lokii"
website: "https://lokii.huangy.top"
license: "MIT"
licenseUrl: "https://github.com/huangy7/lokii/blob/main/LICENSE"
download: "https://github.com/huangy7/lokii/releases/latest"
macos: "13"
arch: both
notarized: false
homebrew: "huangy7/tap/lokii"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/huangy7/lokii"
  - "https://github.com/huangy7/lokii/blob/main/LICENSE"
  - "https://github.com/huangy7/lokii/releases/tag/v0.2.2"
  - "https://github.com/huangy7/homebrew-tap/blob/main/Casks/lokii.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/huangy7/lokii/blob/main/Lokii/Lokii/Assets.xcassets/AppIcon.appiconset/icon_512x512.png
    credit: Lokii contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Lokii searches file and folder names on your Mac and filters the list with each key you press. Press Command-Shift-Space, type part of a name, then press Return to reveal the match in Finder, Space for Quick Look or Command-C to copy its path.

The index lives in memory and comes from a Rust core. Lokii scans each volume once, then follows changes through FSEvents. On the next launch it replays what changed while it was closed, so it does not rescan the whole disk. External drives and SMB shares get their own index, and you can still search a drive's cached list after it is unplugged. iCloud Drive and other cloud folders are opt-in, and Lokii does not download cloud-only files to index them.

Queries go beyond plain substrings:

- wildcards, regular expressions, exact phrases, OR and exclusion;
- filters such as `ext:pdf`, `type:code`, `size:>100m`, `mtime:90d` and `in:Downloads`;
- Pinyin initials and matching between Simplified and Traditional Chinese.

Two window styles share the same query: a floating search bar and a standard window with a folder tree, columns and a breadcrumb bar. Selecting several results shows their total size, which helps when clearing space. A `lokii` command queries the running app from Terminal.

Everything, the Windows tool this resembles, reads the NTFS file table, which a Mac does not have, so Lokii builds its own index instead. The interface is in English and Simplified Chinese. Version 0.2.2 needs macOS 13 or later and comes as separate Apple silicon and Intel disk images. It is ad-hoc signed rather than notarized, so macOS asks you to approve the first launch.

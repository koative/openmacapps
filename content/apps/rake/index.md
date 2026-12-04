---
name: "Rake"
summary: "Maps the whole disk in one view, marks which caches and downloads are safe to clear, and removes only the items you confirm."
category: "Utilities"
tags:
  - disk-usage
  - disk-cleaner
  - storage
  - cleanup
alternativeTo: ["daisydisk"]
repository: "https://github.com/JonasJoe233/rake-mac"
website: "https://jonasjoe233.github.io/rake-mac/"
license: "MIT"
licenseUrl: "https://github.com/JonasJoe233/rake-mac/blob/main/LICENSE"
download: "https://github.com/JonasJoe233/rake-mac/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/JonasJoe233/rake-mac"
  - "https://github.com/JonasJoe233/rake-mac/blob/main/LICENSE"
  - "https://github.com/JonasJoe233/rake-mac/releases/tag/v0.2.1"
  - "https://github.com/JonasJoe233/rake-mac/blob/main/Sources/RakeCore/Strings.swift"
  - "https://jonasjoe233.github.io/rake-mac/"
  - "https://daisydiskapp.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/JonasJoe233/rake-mac/releases/download/v0.2.1/Rake.dmg
    credit: Rake contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Rake scans your Mac and draws the whole disk as a single map, so the folders taking the most space stand out at a glance. Each area is labeled by how safe it is to clear. Caches count as safe, while old downloads are marked to check first.

You tick what you want gone, and Rake shows the exact list of paths before it acts. Caches are deleted, and everything else goes to the Trash, where you can still get it back. iCloud Drive, the Photos library, keychains and backups are never touched. If you refuse access to Desktop, Documents or Downloads when macOS asks, those folders are skipped and counted as unclassified.

DaisyDisk also draws a disk map, but leaves the judgment about each folder to you. Rake adds those safety labels. It was written for people whose AI agents fill the disk but cannot clean outside their sandbox, and it works offline.

The interface is in English and Simplified Chinese, chosen from the system language. Rake needs macOS 13 or later and is a universal build. Version 0.2.1 is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy & Security, or the install script from the README.

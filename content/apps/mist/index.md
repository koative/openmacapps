---
name: "Mist"
summary: "Lists every macOS installer and firmware Apple still serves and downloads the one you pick as an IPSW, app, DMG, ISO or package."
category: "Utilities"
tags:
  - installers
  - downloads
  - virtualization
  - developer-utilities
repository: "https://github.com/ninxsoft/Mist"
website: "https://github.com/ninxsoft/Mist"
license: "MIT"
licenseUrl: "https://github.com/ninxsoft/Mist/blob/main/LICENSE"
download: "https://github.com/ninxsoft/Mist/releases/latest"
macos: "12"
arch: both
notarized: true
freeDownload: true
homebrew: "mist"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ninxsoft/Mist"
  - "https://github.com/ninxsoft/Mist/blob/main/LICENSE"
  - "https://github.com/ninxsoft/Mist/releases/tag/v0.40"
  - "https://github.com/ninxsoft/mist-cli"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ninxsoft/Mist/blob/main/README%20Resources/App%20Icon.png
    credit: Mist contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Mist shows the macOS versions Apple still offers for download, with their build numbers, release dates and sizes, and fetches the one you select. You can hide versions your Mac cannot run, include betas, and export the list as CSV, JSON, a property list or YAML.

Output depends on the target Mac:

- For Apple silicon, a firmware restore file (`.ipsw`) that Mist checks against its SHA-1 checksum, or just the download link copied to the clipboard.
- For Intel Macs, an installer app, a disk image, a bootable ISO for virtual machines such as UTM, Parallels or VMware Fusion, or an installer package.
- Disk images and packages can be code signed on the way out, and finished downloads are cached so the next build is quicker.

Mist reads Apple's standard catalog. You can switch to the customer, developer or public seed catalogs, which only make sense if you belong to those programs. Some builds need Full Disk Access. A privileged helper handles the steps that require administrator rights, so you approve it once.

Mac administrators use it to image machines, and testers use it to keep older versions of macOS at hand. A companion command-line tool, mist-cli, covers scripted use. Mist needs macOS 12 or later, runs natively on Apple silicon and Intel, and version 0.40 is notarized.

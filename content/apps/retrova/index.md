---
name: "Retrova"
summary: "Copies files off damaged or unmountable drives without writing to them, then checks each copy byte for byte."
category: "Utilities"
tags:
  - data-recovery
  - storage
  - files
  - backup
  - cross-platform
repository: "https://github.com/jishnumahanta/retrova"
website: "https://retrova.jishnumahanta.in"
license: "AGPL-3.0"
licenseUrl: "https://github.com/jishnumahanta/retrova/blob/main/LICENSE"
download: "https://github.com/jishnumahanta/retrova/releases/latest"
macos: "11"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/jishnumahanta/retrova"
  - "https://github.com/jishnumahanta/retrova/blob/main/LICENSE"
  - "https://github.com/jishnumahanta/retrova/releases/tag/v1.1.5"
  - "https://retrova.jishnumahanta.in"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jishnumahanta/retrova/releases/download/v1.1.5/Retrova-1.1.5-mac-arm64.dmg
    credit: Retrova contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Retrova pulls files off drives that macOS will not mount. You pick the damaged disk, Retrova reads it through read-only handles, and the files you choose are copied to another drive. Nothing is ever written to the source disk.

Its own parsers read APFS, HFS+, NTFS, FAT, exFAT, ext2 to ext4, XFS and Btrfs, plus BitLocker, LUKS and FileVault volumes when you have the password or key. On NTFS, FAT and exFAT it recovers deleted files with their original names. When there is no usable file system, carving finds 72 formats in the raw blocks, among them camera RAW files, phone photos and videos. A failing drive can be imaged first, healthy areas before damaged ones, in the manner of GNU ddrescue.

- Verification compares each copy with the original blocks by name and size, by sampled hashes or byte for byte, and recopies files that differ.
- SHA-256 manifests and CSV problem logs record the result.
- A reclaim section shrinks bloated virtual disks, turns duplicate files into APFS clones and lists rebuildable developer caches.
- On-device OCR indexes screenshots and photos for text search.

Deleted items go to the Trash. Reading raw devices needs Full Disk Access.

Retrova needs macOS 11 or later. There are separate Apple silicon and Intel downloads and a Windows build. The Mac builds are ad-hoc signed, not notarized, so the first launch has to be allowed in Privacy & Security.

---
name: "DiskWise"
summary: "Shows which folders filled your disk, from DerivedData to Docker images, and moves the ones you pick to the Trash with undo."
category: "Utilities"
tags:
  - disk-cleaner
  - disk-usage
  - cleanup
  - storage
  - developer-utilities
  - mcp
alternativeTo: ["cleanmymac"]
repository: "https://github.com/DreamOfXM/diskwise"
website: "https://dreamofxm.github.io/diskwise/"
license: "Apache-2.0"
licenseUrl: "https://github.com/DreamOfXM/diskwise/blob/main/LICENSE"
download: "https://github.com/DreamOfXM/diskwise/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/DreamOfXM/diskwise"
  - "https://github.com/DreamOfXM/diskwise/blob/main/LICENSE"
  - "https://github.com/DreamOfXM/diskwise/releases/latest"
  - "https://apps.apple.com/app/id6813265402"
  - "https://macpaw.com/cleanmymac"
assets:
  - path: ./assets/icon.png
    source: https://github.com/DreamOfXM/diskwise/blob/main/docs/icon.png
    credit: DiskWise contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DiskWise scans your Mac and draws the whole volume as one ring, with a ledger of folders beside it. Click a row and the folders under it unfold in place. Click a removable arc once to arm it and again to move it to the Trash, and Undo puts it back.

It knows the places a developer's disk fills up: Xcode DerivedData, node_modules folders, Docker.raw, the Homebrew cache, crash dumps and the caches of AI coding tools. Each scan is compared with the previous one, so a folder that jumped by thousands of files gets a red badge and slow growth an amber one.

- A page of things you may no longer need sorts each row into safe to delete, look first, cannot be moved or leave alone, with the reason underneath.
- Sizes are measured in allocated disk blocks, so a sparse disk image counts at its real size.
- A folder that looks like a cache but is not structured like one goes to a read-only list instead.
- The direct download also includes a diskwise command and an MCP server, which share the Trash-only rule.

CleanMyMac covers wider maintenance such as malware scans and app removal, and can clean in one pass. DiskWise only measures and trashes, and never empties the Trash for you. The interface comes in ten languages, including English, Chinese, Japanese and Korean. It requires macOS 13 or later, as a Universal build with a Developer ID signature and Apple's notarization. A Mac App Store version exists without the command-line tool.

---
name: "nodh"
summary: "Copies folders to a drive or S3 bucket as plain files, checks every copy and remembers which drive holds what."
category: "Utilities"
tags:
  - backup
  - external-drives
  - s3
  - search
  - cross-platform
  - mcp
alternativeTo:
  - time-machine
repository: "https://github.com/uttam-gelot/nodh"
website: "https://nodh.dev"
license: "MIT"
licenseUrl: "https://github.com/uttam-gelot/nodh/blob/main/LICENSE"
download: "https://github.com/uttam-gelot/nodh/releases/latest"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/uttam-gelot/nodh"
  - "https://github.com/uttam-gelot/nodh/blob/main/LICENSE"
  - "https://github.com/uttam-gelot/nodh/releases/tag/v0.3.0"
  - "https://nodh.dev"
assets:
  - path: ./assets/icon.png
    source: https://github.com/uttam-gelot/nodh/blob/main/apps/desktop/src-tauri/icons/128x128@2x.png
    credit: nodh contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Point nodh at a folder and a drive, and it copies the files across as an ordinary folder that opens in Finder. It calculates a checksum for each file on the way and can read the backup again later to confirm that nothing has changed.

Every copied file is recorded in a catalog on your Mac. You can add tags and notes, then search with the drive unplugged; the result names the drive that holds the file. A copy of the catalog also goes onto the drive itself.

Time Machine keeps older versions of your files, and can restore a whole Mac. nodh does neither: it holds only the latest copy of each file. In exchange, the backup can be read on any computer without special software.

Know these limits before you rely on it:

- Backups are not encrypted, so anyone with the drive can read them.
- An overwritten file cannot be brought back from an earlier date.
- The first copy of many small files is slower than with tools that pack them together.

Backups can run on a schedule, or start with one click when a known drive is connected. To free space, nodh can remove originals, and does so only after it has read the copy back and found a match. Files on the destination stay until you ask for them to be pruned.

The project is an early release and includes a command-line tool and an MCP server. The universal app runs on Apple silicon and Intel and declares macOS 10.13 as its minimum. It is ad-hoc signed and not notarized, so approve it once in Privacy & Security.

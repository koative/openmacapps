---
name: "Twinfold"
summary: "Frees disk space by turning identical files into APFS clones that share storage, with every run undoable."
category: "Utilities"
tags: ["storage", "disk-usage", "cleanup", "mcp"]
repository: "https://github.com/Himanshu-Sangshetti/twinfold"
website: "https://himanshu-sangshetti.github.io/twinfold/"
license: "MIT"
licenseUrl: "https://github.com/Himanshu-Sangshetti/twinfold/blob/main/LICENSE"
download: "https://github.com/Himanshu-Sangshetti/twinfold/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Himanshu-Sangshetti/twinfold"
  - "https://github.com/Himanshu-Sangshetti/twinfold/blob/main/LICENSE"
  - "https://github.com/Himanshu-Sangshetti/twinfold/releases/tag/v0.7.1"
  - "https://himanshu-sangshetti.github.io/twinfold/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Himanshu-Sangshetti/twinfold/releases/download/v0.7.1/Twinfold-0.7.1.zip
    credit: Twinfold contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Twinfold finds files on your Mac that are byte-for-byte identical, such as the same `node_modules` folder in several projects or a video saved twice, and makes the copies share one set of blocks on disk. Every file stays where it was, with its own name, dates and permissions. Edit one copy later and only that copy changes, because APFS clones split on write.

A scan shows what can be saved before anything happens, grouped by kind, by folder and file by file, and you can leave any folder out. Click a file to see its identical copies and the space before and after. Nothing is deleted.

For each copy, Twinfold clones its twin next to it, carries over permissions, flags, tags, extended attributes and dates, and compares the clone with the original byte for byte. Only then does it swap the clone into place in one atomic rename. A file that changed or is open for writing is skipped. Every run goes into History, and Undo gives each file its own copy again.

A separate `twinfold` command scans, reclaims and undoes from Terminal. An MCP mode lets an AI agent run scans, with a dry run before any change. Scanning, saving space and undo are free without limit. A paid Pro licence adds Automatic, which repeats the job on a schedule from the menu bar.

Twinfold needs macOS 14 or later on an APFS volume and runs on Apple silicon and Intel. The download is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy & Security.

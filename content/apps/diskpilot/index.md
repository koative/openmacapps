---
name: "DiskPilot"
summary: "Scans a Mac's storage, explains what each folder is and whether it can go, and moves your picks to the Trash after a preview."
category: "Utilities"
tags:
  - disk-usage
  - disk-cleaner
  - storage
  - cleanup
  - docker
  - developer-utilities
alternativeTo: ["daisydisk"]
repository: "https://github.com/Devanshgoel-123/diskpilot"
website: "https://diskpilot.live"
license: "MIT"
licenseUrl: "https://github.com/Devanshgoel-123/diskpilot/blob/main/LICENSE"
download: "https://github.com/Devanshgoel-123/diskpilot/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "devanshgoel-123/tap/diskpilot"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Devanshgoel-123/diskpilot"
  - "https://github.com/Devanshgoel-123/diskpilot/blob/main/LICENSE"
  - "https://github.com/Devanshgoel-123/diskpilot/releases/tag/v0.6.7"
  - "https://diskpilot.live"
  - "https://github.com/devanshgoel-123/homebrew-tap/blob/main/Casks/diskpilot.rb"
  - "https://daisydiskapp.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Devanshgoel-123/diskpilot/blob/main/src-tauri/icons/icon.png
    credit: DiskPilot contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DiskPilot scans your home folder and sorts what it finds into eleven categories, from caches and build output to Docker storage and your own documents. Each folder shows the rule that placed it there and how sure the app is. Cleanup suggestions come in three tiers: likely safe, review first and keep.

The scanner is written in Rust, skips symbolic links and counts hard-linked files once. Other views cover:

- the largest files and folders, and your own files grouped by type;
- installed apps with the data each keeps in Library, plus leftovers from removed apps;
- duplicate files, matched by size and then by SHA-256;
- Docker images, containers, volumes and build cache, with the exact command shown before it runs.

Before anything is removed, DiskPilot lists every path in a plan and waits for you to confirm. Items go to the Trash by default, and every action is logged. Where a tool has its own cleanup command, such as `pnpm store prune`, it uses that. DaisyDisk draws the disk as a ring chart and leaves the judging to you. DiskPilot explains each item and focuses on the caches and dependency folders that pile up on developer Macs.

From version 0.6.5 DiskPilot asks for an email address on first launch and sends it, with the app and macOS versions, to its developer. An optional assistant answers questions about your storage using your own Anthropic, OpenAI or OpenRouter key. DiskPilot needs macOS 11 or later and is a universal build. Version 0.6.7 is notarized.

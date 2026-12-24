---
name: "Lap"
summary: "An offline-first photo manager that works on your existing folders, with local AI search and no cloud account."
category: "Media"
tags:
  - photography
  - images
  - local-first
  - local-ai
  - cross-platform
  - photo-library
alternativeTo:
  - google-photos
  - adobe-bridge
repository: https://github.com/julyx10/lap
website: https://julyx10.github.io/lap/
license: "GPL-3.0-or-later"
licenseUrl: https://github.com/julyx10/lap/blob/main/LICENSE
download: https://github.com/julyx10/lap/releases
homebrew: "lap"
arch: both
notarized: true
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/julyx10/lap
  - https://github.com/julyx10/lap/blob/main/LICENSE
  - https://github.com/julyx10/lap/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/julyx10/lap/main/src-tauri/icons/icon.icns
    credit: "julyx10 and Lap contributors"
    license: "GPL-3.0-or-later repository asset; trademarks retained"
---

Point Lap at existing photo and video folders to browse them in place, keeping your originals as ordinary files rather than importing them into a closed database. You can organize libraries by date, folder, location, camera, lens, tags, ratings, and faces. Search works on your Mac through local AI models for text prompts, visual similarity, and face clustering. Unlike Google Photos, Lap requires no cloud account and leaves originals in place.

For culling, Lap pairs RAW with JPEG or HEIC files, plays Live Photos and Motion Photos, offers four-pane comparison with histograms, and removes duplicates using keep rules. Built-in tools cover cropping, straightening, rotating, resizing, and basic image adjustments, plus Smart Albums and a map of geotagged shots. Cloud-only files from OneDrive or macOS stay indexed without downloading automatically.

Edits, tags, ratings, collections, Smart Albums, and AI indexes stay in Lap's local database. You can write supported fields to XMP sidecars manually or through opt-in automatic writeback, while leaving originals untouched. Moving or renaming files outside Lap can break database-only organization, so back up the database alongside your folders.

Notarized macOS downloads cover both Apple silicon and Intel under the GPL-3.0-or-later license. Download only from GitHub Releases or Homebrew (`brew install --cask lap`), as the project warns that `lapphotos.com` is unaffiliated and unofficial.

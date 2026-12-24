---
name: "Rclone UI"
summary: "A desktop interface for rclone that mounts remotes and runs, schedules and monitors transfers to S3 and other storage."
category: "Utilities"
tags:
  - cloud-storage
  - sync
  - backup
  - cross-platform
repository: https://github.com/rclone/rclone-ui
website: https://rcloneui.com
license: "Apache-2.0"
licenseUrl: https://github.com/rclone/rclone-ui/blob/main/LICENSE
download: https://github.com/rclone/rclone-ui/releases
homebrew: "rclone-ui"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/rclone/rclone-ui
  - https://github.com/rclone/rclone-ui/blob/main/LICENSE
  - https://github.com/rclone/rclone-ui/releases
  - https://formulae.brew.sh/cask/rclone-ui
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/rclone/rclone-ui/main/src-tauri/icons/icon.icns
    credit: "Rclone UI contributors"
    license: "Apache-2.0 repository asset; Rclone UI name and logo retained by the project"
---

Manage rclone remotes, mounts, and S3 storage transfers from a desktop window instead of typing commands. Rclone UI sits on top of rclone and lets you run, schedule, and monitor transfer tasks with a focused set of controls.

Rclone UI 3 does not update itself to version 4. If you run version 3, you have to download the new release manually. If you already have a beta of Rclone UI 4 installed, you can update from the Settings menu. The project keeps its feature set narrow and points organizations and heavy setups to self-hosted Rclone Cloud instead.

Both Apple Silicon and Intel Mac builds ship as disk images and compressed app archives under the Apache-2.0 license. The repository covers macOS, Linux, and Windows. Community translations can be submitted without cloning the source, and the README lists a curl-to-shell install script, though you can download the release files directly from GitHub instead.

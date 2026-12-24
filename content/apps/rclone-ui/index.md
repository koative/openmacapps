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

Manage cloud storage through rclone without typing its commands. Rclone UI works with every remote you set up there, such as S3-compatible buckets, Backblaze or Cloudflare storage.

- Mounts a remote as a drive and can mount it again at login.
- Runs copy, sync and move jobs and shows their progress.
- Schedules tasks once or on a repeating plan.
- Controls rclone on a server or in a Docker container from the same window.

Be careful with sync jobs. A sync makes the target match the source, so files that exist only on the target are deleted.

The app is free to use. The developer sells an optional lifetime license that unlocks extra features, and the code for that license check is part of the published source. The license is Apache-2.0.

Version 3 does not update itself to version 4, so you have to download the new release by hand. Builds for Apple silicon and Intel are on GitHub, and there is a Homebrew cask. The app also runs on Windows and Linux.

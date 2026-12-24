---
name: "KopiaUI"
summary: "The desktop app for Kopia, an encrypted, deduplicating backup tool that saves snapshots to cloud, network or local storage."
category: "Utilities"
tags:
  - backup
  - encryption
  - cloud-storage
  - s3
  - sftp
  - cross-platform
alternativeTo:
  - backblaze
  - time-machine
repository: https://github.com/kopia/kopia
website: https://kopia.io
license: "Apache-2.0"
licenseUrl: https://github.com/kopia/kopia/blob/master/LICENSE
download: https://kopia.io/docs/installation/
arch: both
homebrew: "kopiaui"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/kopia/kopia
  - https://github.com/kopia/kopia/blob/master/LICENSE
  - https://kopia.io/docs/installation/
  - https://github.com/kopia/kopia/releases
  - https://kopia.io/docs/features/
  - https://www.backblaze.com/cloud-backup/personal
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/kopia/kopia/master/app/assets/icon.icns
    credit: "Kopia authors"
    license: "Apache-2.0; upstream project asset, trademarks retained"
---

Choose folders in KopiaUI, point it at a storage location, and it saves dated snapshots you can browse and restore from. It does not image the whole disk. Policies control the schedule, how long snapshots are kept, which files are skipped and whether data is compressed.

Files are encrypted on your Mac before upload. Unchanged data is not sent again, and duplicate or renamed files are stored once. A repository can live on:

- Amazon S3 or a compatible service, Azure, Google Cloud Storage or Backblaze B2
- a WebDAV or SFTP server
- a local drive, a network share or your own Kopia Repository Server

Some other services work through Rclone, which the project calls experimental.

Backblaze's backup product stores your files on its own service, while with Kopia you arrange and pay for storage yourself. Unlike Time Machine, it backs up only what you select.

Several computers can share a repository, but it has a single password and no access control. Share one only with people you trust to read everything in it.

The download covers Apple silicon and Intel. The app includes the `kopia` command for features the interface does not expose yet.

---
name: Bucketdeck
summary: Opens Amazon S3 and S3-compatible buckets like folders, to browse, preview, share and manage the files in them.
category: Internet
tags:
  - cloud
  - file-transfer
  - s3
  - cloud-storage
alternativeTo:
  - transmit
repository: https://github.com/koative/bucketdeck
website: https://bucketdeck.com
license: GPL-3.0-only
licenseUrl: https://github.com/koative/bucketdeck/blob/main/LICENSE
download: https://github.com/koative/bucketdeck/releases/latest
macos: "26"
arch: both
notarized: true
freeDownload: true
homebrew: "koative/tap/bucketdeck"
featured: false
added: '2026-10-18'
verified: '2026-12-24'
icon: ./assets/icon.png
screenshots:
  - src: ./assets/grid.webp
    alt: Grid view of a sample campaign folder with large product pictures, the Info panel for a selected picture and a bar of file actions.
    source: https://github.com/koative/bucketdeck/blob/main/docs/media/browser-grid.png
    credit: koative
  - src: ./assets/list.webp
    alt: List view of the same folder with name, size, modified and kind columns, one picture selected and shown in the Info panel.
    source: https://github.com/koative/bucketdeck/blob/main/docs/media/browser-list.png
    credit: koative
  - src: ./assets/storage-overview.webp
    alt: Storage Overview of a sample bucket with a treemap of its folders by size and kind, its storage classes and largest files.
    source: https://github.com/koative/bucketdeck/blob/main/docs/media/storage-overview.png
    credit: koative
  - src: ./assets/cost-insights.webp
    alt: Cost Insights, a Pro feature, showing what each folder of a sample bucket costs a month and what unfinished uploads add.
    source: https://github.com/koative/bucketdeck/blob/main/docs/media/cost-insights.png
    credit: koative
sources:
  - https://github.com/koative/bucketdeck
  - https://github.com/koative/bucketdeck/blob/main/LICENSE
  - https://github.com/koative/bucketdeck/releases
  - https://github.com/koative/bucketdeck/blob/main/docs/compatibility.md
  - https://github.com/koative/bucketdeck/blob/main/docs/security.md
assets:
  - path: ./assets/icon.png
    source: https://github.com/koative/bucketdeck/blob/main/brand/app-icon/bucketdeck-256.png
    credit: koative
    license: Koative LLC's app icon, not covered by the GPL-3.0 code license; macOS's own rendering of the app icon, used unmodified to identify the app
  - path: ./assets/grid.webp
    source: https://github.com/koative/bucketdeck/blob/main/docs/media/browser-grid.png
    credit: koative
    license: GPL-3.0 (repository license); real app window with fictional demo content
  - path: ./assets/list.webp
    source: https://github.com/koative/bucketdeck/blob/main/docs/media/browser-list.png
    credit: koative
    license: GPL-3.0 (repository license); real app window with fictional demo content
  - path: ./assets/storage-overview.webp
    source: https://github.com/koative/bucketdeck/blob/main/docs/media/storage-overview.png
    credit: koative
    license: GPL-3.0 (repository license); real app window with fictional demo content
  - path: ./assets/cost-insights.webp
    source: https://github.com/koative/bucketdeck/blob/main/docs/media/cost-insights.png
    credit: koative
    license: GPL-3.0 (repository license); real app window with fictional demo content
---

Bucketdeck opens S3 buckets like folders on your Mac. Each bucket is a colored card; behind it you browse a grid or a list, press Space for Quick Look, and see tags, headers and photo details in the Info panel. Press Command-K to jump to any connection, bucket or folder by part of its name.

Two sample buckets let you try everything without an account. For your own storage, pick a provider such as Amazon S3, Cloudflare R2 or Backblaze B2, or enter any S3-compatible address. Keys are kept in the macOS Keychain.

Every connection is read-only until you turn on Allow changes for it. After that you can:

- upload, rename, move and delete files;
- restore earlier versions on buckets that keep them;
- compare a folder on the Mac with one in S3 and copy over what changed.

Sharing makes a link that expires after 15 minutes to 7 days. Storage Overview draws a map of what fills a bucket.

Transmit covers many kinds of servers, while Bucketdeck speaks only S3. It has no two-way sync and does not mount buckets in Finder.

Four extras belong to [Bucketdeck Pro](https://bucketdeck.com/pro/), a one-time purchase with a trial: Cost Insights, Quick Share, copying between providers, and scheduled backups. The official download includes the Pro code, which is not open source. A build from the public source is the complete free app without it.

It needs macOS 26 or later, runs on Apple silicon and Intel Macs, and is notarized. Releases up to v0.2.3 were under the MIT license; later ones use the GPL-3.0. It is made by koative, the team behind this catalog.

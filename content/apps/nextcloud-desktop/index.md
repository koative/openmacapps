---
name: "Nextcloud Desktop"
summary: "The official sync client that keeps chosen folders on your Mac in step with your files on a Nextcloud server."
category: "Utilities"
tags:
  - file-sync
  - cloud-storage
  - self-hosted
  - cross-platform
alternativeTo:
  - dropbox
  - google-drive
  - icloud-drive
  - onedrive
repository: https://github.com/nextcloud/desktop
website: https://nextcloud.com
license: "GPL-2.0-or-later"
licenseUrl: https://github.com/nextcloud/desktop/blob/master/COPYING
download: https://nextcloud.com/install/#install-clients
macos: "13"
homebrew: "nextcloud"
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/nextcloud/desktop
  - https://github.com/nextcloud/desktop/blob/master/COPYING
  - https://github.com/nextcloud/desktop/blob/master/REUSE.toml
  - https://nextcloud.com/install/#install-clients
  - https://github.com/nextcloud/desktop/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/nextcloud/desktop/blob/master/theme/colored/Nextcloud-macOS-icon.svg
    credit: "Nextcloud GmbH"
    license: "Nextcloud trademark (LicenseRef-NextcloudTrademarks); not covered by the GPL-2.0-or-later code license"
---

When your files live on a Nextcloud server, Nextcloud Desktop keeps chosen folders on your Mac matched with that server. The client runs on macOS, Windows, and Linux, and unlike Dropbox, it is open source under the GPL-2.0-or-later license.

The repository links installers from nextcloud.com, full releases on the separate nextcloud-releases repository, and daily builds from Nextcloud's download server. Manuals for users, admins, and developers live on the Nextcloud docs site.

- Requires a Nextcloud server to sync with; the README includes a Docker command for running a local test server.
- Uses Xcode, CMake, Qt6, OpenSSL, QtKeychain, and SQLite if you build it from source.
- Supports running a development build beside an installed copy with the NEXTCLOUD_DEV CMake flag.

Nextcloud Desktop requires macOS 13 Ventura or newer. Releases on this repository carry no installer files directly, so download binaries from nextcloud.com instead. Because it syncs chosen folders to your server, files you place in those folders leave your Mac for that server.

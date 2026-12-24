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

Pick folders on a Nextcloud server and keep them in step with your Mac. The client uploads your changes and pulls in the edits made on other devices or by people you share with, and it leaves you with local copies you can open offline.

It does nothing without an account on a Nextcloud server. That can be a server you run yourself or one from a hosting provider. Files you put in a synced folder leave your Mac for that server, so it matters who operates it.

Unlike Dropbox, both the client and the server software are open source, and you choose where the files are stored. The same client exists for Windows and Linux.

The current release needs macOS 13 or later. For older systems, Nextcloud lists a legacy build that runs on macOS 11 and up.

Download the installer from nextcloud.com or use the `nextcloud` Homebrew cask. The code repository on GitHub carries no installers itself. The app is free and licensed under GPL-2.0-or-later.

---
name: "Seafile"
summary: "The desktop sync client for Seafile servers, keeping chosen libraries mirrored between your Mac and the server."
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
repository: https://github.com/haiwen/seafile-client
website: https://www.seafile.com
license: "Apache-2.0"
licenseUrl: https://github.com/haiwen/seafile-client/blob/master/LICENSE
download: https://www.seafile.com/en/download/
macos: "11"
homebrew: "seafile-client"
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/haiwen/seafile-client
  - https://github.com/haiwen/seafile-client/blob/master/LICENSE
  - https://github.com/haiwen/seafile/blob/master/LICENSE.txt
  - https://www.seafile.com/en/download/
  - https://github.com/haiwen/seafile-client/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/haiwen/seafile-client/blob/master/data/icons/128x128/apps/seafile.png
    credit: "Seafile Ltd."
    license: "Apache-2.0; upstream project asset, trademarks retained"
---

Keep folders on your Mac in step with a Seafile server. Files on the server are grouped into libraries, and you pick the ones you want as local folders. The client uploads your changes and downloads the edits made on other devices or by people you share with.

You need an account on a Seafile server before the app is of any use. Unlike Dropbox, that server can be one you run yourself; it can also belong to your company or school.

The download page on seafile.com lists macOS 11 or later, and there is a `seafile-client` cask on Homebrew. Do not look for the Mac installer on GitHub, where recent releases carry only Linux files.

Two licenses apply. The client you see is under Apache-2.0, while the sync daemon bundled with it comes from the separate seafile repository under GPL-2.0.

If you only want to browse the files on a server without syncing them, Seafile offers another client for that, called SeaDrive.

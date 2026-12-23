---
name: "Munki"
summary: "Installs, updates and removes software on managed Macs from a repository that an administrator keeps on a web server."
category: "Utilities"
tags:
  - mdm
  - app-management
  - installers
  - updates
repository: https://github.com/munki/munki
website: https://www.munki.org/munki/
license: "Apache-2.0"
licenseUrl: https://github.com/munki/munki/blob/main/LICENSE.md
download: https://github.com/munki/munki/releases/latest
macos: "10.15"
arch: both
notarized: true
freeDownload: true
homebrew: munki
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/munki/munki
  - https://github.com/munki/munki/blob/main/LICENSE.md
  - https://github.com/munki/munki/releases/tag/v7.4.3
  - https://www.munki.org/munki/
  - https://github.com/munki/munki/wiki/Overview
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/munki/munki/blob/main/code/apps/Managed%20Software%20Center/Managed%20Software%20Center/Assets.xcassets/AppIcon.appiconset/MunkiStatus_512_2x.png
    credit: Munki contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Munki lets an administrator decide which software is on a group of Macs. Packages and disk images sit on an ordinary web server, and each Mac reads a manifest that says what to install, update or remove.

On those Macs, people see one app, Managed Software Center. It lists pending updates and offers optional software that they can install or remove themselves, without administrator rights.

- Standard Apple packages and drag-and-drop disk images both work, often without repackaging.
- A rule can update software that was installed some other way, as long as an older version is found.
- Apple's own updates show up in the same list. Munki can install them on Intel Macs, while on Apple silicon it can only prompt you to do so.
- The server needs no special software, just a place to put files.

Without such a repository the app has nothing to offer, so the download alone is of little use on a single personal Mac. Repositories are built with the included command-line tools, and a small one for trying things out can live on the same Mac. Munki handles software delivery and leaves inventory, settings and remote help to other products.

The download is an installer package. It adds command-line tools and background components next to the app, and asks for an administrator password. Version 7.4.3 is a universal build for macOS 10.15 or later, signed and notarized. For macOS 27 the project recommends version 7.3 or newer.

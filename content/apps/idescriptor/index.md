---
name: iDescriptor
summary: "Browses an iPhone or iPad from a computer: photos, files, battery details, screen mirroring and local backups."
category: Utilities
tags:
  - ios
  - iphone
  - file-transfer
  - backup
  - cross-platform
alternativeTo:
  - imazing
  - 3utools
repository: https://github.com/iDescriptor/iDescriptor
website: https://idescriptor.github.io
license: AGPL-3.0
licenseUrl: https://github.com/iDescriptor/iDescriptor/blob/main/LICENSE
download: https://github.com/iDescriptor/iDescriptor/releases/latest
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/iDescriptor/iDescriptor
  - https://github.com/iDescriptor/iDescriptor/blob/main/LICENSE
  - https://github.com/iDescriptor/iDescriptor/blob/main/PRIVACY.md
  - https://github.com/iDescriptor/iDescriptor/releases/tag/v0.6.2
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/iDescriptor/iDescriptor/releases/download/v0.6.2/iDescriptor-v0.6.2-Apple_Silicon.dmg
    credit: iDescriptor contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Connect an iPhone or iPad by cable or Wi-Fi and iDescriptor opens it up on your computer. Albums appear as they do in Photos, a file explorer opens the device's storage, and a details page reads battery information from the device.

- Photos can be exported over the cable, or sent wirelessly with the help of Apple's Shortcuts app.
- The device's screen can be mirrored through AirPlay or a live view.
- A location can be simulated for testing.
- A cable check reports whether a connected USB cable is genuine.
- Apps can be downloaded from the App Store and installed after you sign in with an Apple Account.

Backups are marked experimental and cover iOS 13 to 26, so keep an iCloud or Finder backup as well. Scheduled snapshots and readable exports of messages are where iMazing goes further. Flashing firmware is left to tools such as 3uTools, and installing your own IPA files is still on the project's list.

The privacy policy states that nothing is collected and that Apple Account details go only to Apple's servers.

Version 0.6.2 needs macOS 13 or later and comes as separate Apple silicon and Intel disk images. Neither is notarized. On Apple silicon macOS may call the app damaged, and the project gives a Terminal command that clears the download flag.

---
name: "SWizardNeo"
summary: "Moves files and installs games on a modified Nintendo Switch from your Mac, over USB or Wi-Fi."
category: "Utilities"
tags:
  - file-transfer
  - usb
  - gaming
  - files
repository: "https://github.com/SSStingg/SWizardNeo"
website: "https://github.com/SSStingg/SWizardNeo"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/SSStingg/SWizardNeo/blob/master/LICENSE"
download: "https://github.com/SSStingg/SWizardNeo/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/SSStingg/SWizardNeo"
  - "https://github.com/SSStingg/SWizardNeo/blob/master/LICENSE"
  - "https://github.com/SSStingg/SWizardNeo/releases/tag/v1.0.2"
  - "https://github.com/Flagrare/swizard"
assets:
  - path: ./assets/icon.png
    source: https://github.com/SSStingg/SWizardNeo/releases/download/v1.0.2/SWizardNeo-v1.0.2-macos-arm64.dmg
    credit: SWizardNeo contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Connect a Nintendo Switch that runs custom firmware, and SWizardNeo copies files to it and installs `.nsp`, `.nsz`, `.xci` and `.xcz` packages you drag onto its window. A queue shows the speed and time remaining, and failed items can be retried.

There are four ways to connect. The first three need the DBI file manager on the console:

- MTP browses the SD card, internal storage, saves and album, and can upload, download, rename and delete. It asks for your administrator password at each connection.
- DBIbackend installs games over a USB cable without a password.
- FTP installs over Wi-Fi and remembers the addresses of several consoles.
- Hekate mounts the SD card as a drive on the Mac, with no need to take it out.

In Hekate mode the app can also upgrade an Atmosphere firmware pack. It previews the change first and keeps the `switch`, `Nintendo` and `emuMMC` folders. A backup of the card is still sensible, because a failed upgrade can leave the console unable to start.

An unmodified Switch does not work with this app. Changing the console's firmware can get it banned from Nintendo's online services, and you are responsible for having the right to install a game.

SWizardNeo is a modified version of the SWizard project and is available in 14 languages. The build is for Apple silicon Macs with macOS 15 or later. It is ad-hoc signed and not notarized, so macOS blocks it at first. The instructions suggest a Terminal command that removes the quarantine flag; Open Anyway in Privacy & Security is the usual alternative.

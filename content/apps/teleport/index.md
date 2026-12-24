---
name: 'Teleport'
summary: "Shares one keyboard and pointing device across multiple Macs over the network, with clipboard sync."
category: 'Utilities'
tags:
  - keyboard
  - mouse
  - clipboard
  - sharing
  - network
alternativeTo:
  - synergy
repository: https://github.com/johndbritton/teleport
website: https://github.com/johndbritton/teleport
license: GPL-2.0
licenseUrl: https://github.com/johndbritton/teleport/blob/main/LICENSE
download: https://github.com/johndbritton/teleport/releases
maintenance: "unmaintained"
maintenanceNote: "No release since February 2022 and no change to the code since August 2024."
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/johndbritton/teleport
  - https://github.com/johndbritton/teleport/blob/main/LICENSE
  - https://github.com/johndbritton/teleport/releases
  - https://formulae.brew.sh/cask/abyssoft-teleport
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/johndbritton/teleport/main/teleport.icns
    credit: 'Julien Robert (abyssoft) and Teleport contributors'
    license: 'GPL-2.0 repository asset; Teleport name and icon retained by the project'
---

Move one keyboard and pointing device across several Macs on your network without a hardware switch. Teleport is a GPL-2.0 alternative to Synergy focused on Mac-to-Mac input sharing.

The project started as closed-source software by Julien Robert and opened up after discontinuation. Volunteers led by John Britton now maintain it ad-hoc to keep key features working rather than add new ones.

- Client mode sends your keyboard and pointing-device input to another Mac.
- Server mode lets another Mac control your local keyboard and pointing device.
- Pasteboard synchronization shares the clipboard across Macs, and a Sync Sleep Status option lets the remote Mac stay awake when the controlling one sleeps.

Older features including file drag and drop, encrypted network traffic, and status displays are unsupported and may be removed if they break. The latest release dates from 2022, and the README only confirms key features on macOS Big Sur. It installs from GitHub Releases or the abyssoft-teleport Homebrew cask.

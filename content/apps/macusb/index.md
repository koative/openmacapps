---
name: "macUSB"
summary: "A guided app for creating bootable USB drives for macOS, Windows and Linux, with a built-in macOS installer downloader."
category: "Utilities"
tags:
  - external-drives
  - downloads
  - linux
alternativeTo:
  - rufus
  - ventoy
repository: https://github.com/Kruszoneq/macUSB
website: https://macusb.app
license: "MIT"
licenseUrl: https://github.com/Kruszoneq/macUSB/blob/main/LICENSE.txt
download: https://github.com/Kruszoneq/macUSB/releases
macos: "14.6"
arch: both
freeDownload: true
homebrew: "macusb"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Kruszoneq/macUSB
  - https://github.com/Kruszoneq/macUSB/blob/main/LICENSE.txt
  - https://github.com/Kruszoneq/macUSB/releases
  - https://formulae.brew.sh/cask/macusb
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Kruszoneq/macUSB/main/docs/readme-assets/images/macUSBicon.png
    credit: "Krystian Pierz (macUSB)"
    license: "MIT; upstream project asset, trademarks retained"
---

Pick a local image or fetch an installer from Apple, and macUSB guides you through creating a bootable USB drive or SD card. For macOS it reads `.dmg`, `.cdr`, `.iso`, and `.app` files; for Windows and Linux it reads `.iso` files, and it checks SHA-256 checksums on supported sources. Linux and raw image writes are verified afterward with SHA-256. The built-in downloader connects to Apple servers, checks free space first, and optionally includes Public Beta releases. Unlike Rufus, macUSB runs on a Mac and has that Apple installer downloader built in.

macOS coverage spans Mac OS X Tiger 10.4 through macOS Golden Gate 27. Creating Golden Gate 27 media requires an Apple silicon Mac, and only 10.12.6 is supported for Sierra. On Golden Gate, Yosemite through Catalina installers with an Intel-only `createinstallmedia` tool need Rosetta, which the app offers to install. Hold Option while choosing a target to erase and write Lion 10.7 or later to an existing HFS+ volume on a GPT drive without repartitioning.

Windows media covers Vista through 11 and Server 2008 R2 through 2025 on MBR/FAT32. For 64-bit Windows 10 and 11, optional `Autounattend.xml` setup can bypass the Microsoft account requirement, and on Windows 11 can bypass supported hardware checks. If `install.wim` exceeds 4 GB, install `wimlib` separately to split it.

You need macOS Sonoma 14.6 or later on Apple silicon or Intel, plus Full Disk Access and Background App Activity for macUSB and its helper. Media needs the source size plus 5%, and writing erases everything on it.

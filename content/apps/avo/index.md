---
name: "Avo"
summary: "Runs Android apps and games on Apple silicon Macs in a virtual machine, each app in its own window with key mapping for games."
category: "Utilities"
tags:
  - android
  - virtualization
  - games
  - apple-silicon
alternativeTo: ["bluestacks"]
repository: "https://github.com/nizwar/avo"
website: "https://avodroid.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/nizwar/avo/blob/main/LICENSE"
download: "https://github.com/nizwar/avo/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/nizwar/avo"
  - "https://github.com/nizwar/avo/blob/main/LICENSE"
  - "https://github.com/nizwar/avo/releases/tag/v1.1.1"
  - "https://github.com/nizwar/avo/blob/main/docs/architecture.md"
  - "https://avodroid.com"
  - "https://www.bluestacks.com/mac"
assets:
  - path: ./assets/icon.png
    source: https://github.com/nizwar/avo/releases/download/v1.1.1/Avo-1.1.1-b127.dmg
    credit: Avo contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Avo turns each Android app into something that behaves like a Mac app. You double-click an APK, XAPK, APKM or APKS file, or drop it on Avo, and the app opens in its own window with a Dock icon, Launchpad and Spotlight entries, and a place in Command-Tab. Notifications land in Notification Center, the clipboard is shared and links open in the Mac's browser.

Behind the windows, Avo boots an unmodified AOSP image in a virtual machine on Apple's Hypervisor framework. Graphics run on the Mac's GPU through gfxstream, MoltenVK and Metal. On first launch a setup assistant downloads the Android image from Google's public build server.

- Key mapping places keys on a game's touch controls, with templates for shooters, MOBAs and racing games.
- Shooter mode adds mouse-look, and game controllers work with a visual editor.
- A frame-rate cap of 30 to 120 fps, render scaling and a shader cache tune games.
- Google Play is optional and installed on request; ADB and the `avoctl` command line are there for developers.

BlueStacks Air also runs Android games on Apple silicon, but it is built around the BlueStacks game store. Avo starts from plain Android, adds Google Play only when you ask, and adds no auto-aim or macros.

Apps that check hardware attestation, such as most banking apps, generally refuse to run, and some online games block virtual machines. Apps built only for 32-bit or x86 cannot run either. Classic Bluetooth headsets do not work yet. Avo needs an Apple silicon Mac with macOS 15 or later and at least 10 GB of free disk. Releases are notarized and update themselves from version 1.0 on.

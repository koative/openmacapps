---
name: "Oink"
summary: "Shares one keyboard, mouse and trackpad across nearby Macs and PCs, with a shared clipboard, drag and drop and audio."
category: "Utilities"
tags:
  - keyboard
  - mouse
  - clipboard
  - network
  - cross-platform
alternativeTo: ["synergy"]
repository: "https://github.com/oinkvm/oink"
website: "https://github.com/oinkvm/oink"
license: "GPL-3.0-only"
licenseUrl: "https://github.com/oinkvm/oink/blob/main/LICENSE"
download: "https://github.com/oinkvm/oink/releases/latest"
macos: "14.2"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/oinkvm/oink"
  - "https://github.com/oinkvm/oink/blob/main/LICENSE"
  - "https://github.com/oinkvm/oink/blob/main/LICENSE-ADDITIONAL-TERMS.md"
  - "https://github.com/oinkvm/oink/blob/main/PRIVACY.md"
  - "https://github.com/oinkvm/oink/releases/tag/v0.3.7"
assets:
  - path: ./assets/icon.png
    source: https://github.com/oinkvm/oink/releases/download/v0.3.7/Oink-0.3.7-macos-arm64.zip
    credit: Oink contributors
    license: GPL-3.0-only; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Oink lets the keyboard, mouse and trackpad of any one computer control the others on the same network. Push the pointer off the edge of one screen and it carries on onto the next machine, and typing follows it. Every machine runs Oink and finds the others on the local network by itself.

There is no server or main machine. Oink connects the computers as peers, so the keyboard on any of them can drive the rest. The clipboard syncs between all of them. You can drag text, images and files from one computer straight into a window on another, including into apps such as Chrome. Audio from several machines can play through the speakers or headphones plugged into one of them. Trackpad gestures carry across too, though trackpads on Windows have not been tested. All traffic is encrypted.

Oink works between Macs and Windows PCs and was written from scratch. It cannot talk to Deskflow, Synergy or other software KVMs. Synergy needs one computer set up as the server, while Oink treats every machine the same way.

Crash and performance reports are off unless you opt in. At startup the app fetches a sponsor image from the developer's site.

The Mac version needs macOS 14.2 or later. Apple silicon and Intel have separate downloads, and the Intel build has not been tested. Version 0.3.7 is signed and notarized. The code is GPL-3.0-only, with added terms that keep the Oink name off modified versions.

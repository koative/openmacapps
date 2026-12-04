---
name: "PasteFerry"
summary: "Syncs the clipboard and sends files directly between paired Macs, PCs and Linux machines, with a searchable copy history."
category: "Utilities"
tags:
  - clipboard
  - clipboard-manager
  - file-transfer
  - peer-to-peer
  - sync
  - encryption
  - cross-platform
alternativeTo: ["paste"]
repository: "https://github.com/baiyuze/pasteferry"
website: "https://pasteferry.cc/en/"
license: "AGPL-3.0"
licenseUrl: "https://github.com/baiyuze/pasteferry/blob/main/LICENSE"
download: "https://github.com/baiyuze/pasteferry/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/baiyuze/pasteferry"
  - "https://github.com/baiyuze/pasteferry/blob/main/LICENSE"
  - "https://github.com/baiyuze/pasteferry/releases/tag/v2.15.1"
  - "https://pasteferry.cc/en/"
  - "https://pasteferry.cc/en/download/"
  - "https://pasteapp.io/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/baiyuze/pasteferry/blob/main/docs/assets/icon.png
    credit: PasteFerry contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

PasteFerry links your computers so that what you copy on one can be pasted on another. Pair two machines once with a code; after that, text, rich text, images, files and whole folders copied on either side arrive on the other. Items over 50 MB, a limit you can change, sync as a record you fetch when you need them.

On the same network the devices find each other and connect directly with no server. Across networks they connect through NAT hole punching, using the project's signalling service or one you host yourself. Content is end-to-end encrypted, and an encrypted relay carries it only when a direct connection fails. The Devices list shows which path each computer is using.

- Press Option-V in any app to search your copy history and paste an item where the cursor is. Chinese text also matches by pinyin.
- History keeps items for three days by default, and starred favourites never expire.
- Send Files drops files or folders onto a paired computer, resumes broken transfers and checks each file with SHA-256.
- Contacts let you send files to someone else's computer, which accepts each batch.

Paste keeps a clipboard history too and syncs it between Apple devices through iCloud. PasteFerry syncs between Mac, Windows and Linux without a shared account. It needs macOS 13 or later, with separate downloads for Apple silicon and Intel. The builds are ad-hoc signed and not notarized, so macOS asks you to confirm the first launch. It offers 18 interface languages, including English and Chinese.

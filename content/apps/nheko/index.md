---
name: "Nheko"
summary: "Connects to the Matrix chat network in a Qt client with end-to-end encryption, custom stickers, and voice and video calls."
category: "Internet"
tags:
  - matrix
  - messaging
  - encrypted-chat
  - chat
  - cross-platform
repository: https://github.com/Nheko-Reborn/nheko
website: https://nheko-reborn.github.io
license: "GPL-3.0-or-later"
licenseUrl: https://github.com/Nheko-Reborn/nheko/blob/master/COPYING
download: https://github.com/Nheko-Reborn/nheko/releases
macos: "10.14"
arch: both
homebrew: "nheko"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Nheko-Reborn/nheko
  - https://github.com/Nheko-Reborn/nheko/blob/master/COPYING
  - https://github.com/Nheko-Reborn/nheko/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/Nheko-Reborn/nheko/blob/master/resources/nheko.icns
    credit: "Nheko Contributors"
    license: "GPL-3.0-or-later; upstream project asset, trademarks retained"
---

Press Ctrl+K to jump between Matrix chat rooms in a C++ and Qt client built to feel like a mainstream messenger rather than an IRC window. Nheko handles creating, joining, and leaving rooms, invites, user registration, and basic communities. Messages support replies with inline images, audio, and files, plus custom stickers and emoji organized into private or room-wide image packs.

Conversations include typing notifications, username auto-completion, read receipts, message redaction, mention notifications, and light, dark, or system themes. You can run separate profiles from the command line with the -p flag, and ban, unban, kick, or redact by replying. Voice and video calls are included, though call support varies by platform.

End-to-end encryption is available, though it has never been audited and carries no security guarantees. The D-Bus plugin API does not work on macOS. You need a Matrix account, and presence or status messages require server support. Some image formats such as WebP may need extra Qt image plugins.

The README lists macOS 10.14 or later, with separate disk images for Apple silicon and Intel Macs, plus Homebrew installation. Releases are infrequent; the latest stable build here is from August 2025. Building from source needs Xcode 10.2 or later and dependencies such as Qt6, CMake, LMDB, and libolm.

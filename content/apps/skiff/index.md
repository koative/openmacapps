---
name: skiff
summary: Sends files and text between a Mac and a phone's browser over the same Wi-Fi.
category: Utilities
tags:
  - file-transfer
  - local-network
  - menu-bar
  - qr-code
repository: https://github.com/seeeeeeong/skiff
website: https://github.com/seeeeeeong/skiff
license: MIT
licenseUrl: https://github.com/seeeeeeong/skiff/blob/main/LICENSE
download: https://github.com/seeeeeeong/skiff/releases/latest
freeDownload: true
macos: '13'
arch: apple-silicon
alternativeTo:
  - airdrop
featured: false
added: '2026-12-30'
verified: '2026-12-30'
sources:
  - https://github.com/seeeeeeong/skiff
  - https://github.com/seeeeeeong/skiff/blob/7bfefc7223790531f242da519abdb6c8029b439f/README.md
  - https://github.com/seeeeeeong/skiff/blob/main/LICENSE
  - https://github.com/seeeeeeong/skiff/releases/tag/v0.3.0
assets:
  - path: ./assets/overview.webp
    source: https://github.com/seeeeeeong/skiff/blob/7bfefc7223790531f242da519abdb6c8029b439f/.github/readme/hero.png
    credit: seeeeeeong
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/seeeeeeong/skiff/blob/7bfefc7223790531f242da519abdb6c8029b439f/apps/mac/Resources/AppIcon.icns
    credit: seeeeeeong
    license: MIT; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/overview.webp
    alt: The skiff panel on the Mac with recent transfers, beside the phone page for choosing files and sending text.
    source: https://github.com/seeeeeeong/skiff/blob/7bfefc7223790531f242da519abdb6c8029b439f/.github/readme/hero.png
    credit: seeeeeeong
icon: ./assets/icon.png
---

Click the menu bar icon, scan the QR code with your phone, and a page opens in its browser. Photos, videos and other files you pick there land in the Downloads folder of the Mac. For the other direction, drop files on the menu bar icon and tap Save on the phone. Text and pasted images go to and from the clipboard too.

Nothing has to be installed on the phone. AirDrop works between Apple devices only, while skiff also works with Android, through Chrome or Samsung Internet. After the first scan, the phone can return through a bookmark.

If a transfer stops halfway, pick the same file again and it carries on, even after a restart. Unfinished uploads are kept for an hour.

The connection is not encrypted. The page uses plain HTTP, so someone on the same network could read what you send. Use a network you trust, or your phone's hotspot. Only phones that scanned the code, or that you approved on the Mac, can connect.

Both devices must be on the same network, and the Mac has to stay awake. Guest and office Wi-Fi often keep devices apart. There is no account, and files don't go over the internet.

Skiff needs macOS 13 or later on Apple silicon. The developer says the download is signed and notarized.

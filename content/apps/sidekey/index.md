---
name: "Sidekey"
summary: "Mac helper for the free Sidekey iPhone app that turns the phone into a wireless keyboard, trackpad and mic."
category: "Utilities"
tags:
  - keyboard
  - network
  - iphone
  - mouse
repository: "https://github.com/wongsiufool/sidekey"
website: "https://wongsiufool.github.io/sidekey/"
license: "MIT"
licenseUrl: "https://github.com/wongsiufool/sidekey/blob/main/LICENSE.txt"
download: "https://github.com/wongsiufool/sidekey/releases/latest"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/wongsiufool/sidekey"
  - "https://github.com/wongsiufool/sidekey/blob/main/LICENSE.txt"
  - "https://github.com/wongsiufool/sidekey/releases"
  - "https://wongsiufool.github.io/sidekey/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/wongsiufool/sidekey/main/server/sidekey.icns"
    credit: "Kaihong Chen"
    license: "MIT; upstream app icon, trademarks retained"
---

Scan the QR code shown by the Mac helper using the free Sidekey iPhone app to turn your phone into a wireless shortcut keyboard, trackpad, and microphone. The open-source Mac helper runs locally and injects keystrokes, mouse moves, and pasted text over your Wi-Fi network.

- Connects over TLS-encrypted WebSockets using a 128-bit token and a self-signed certificate whose SHA-256 fingerprint is pinned during QR pairing.
- Stores tokens and private keys with owner-only file permissions and writes no logs by default.
- Surfaces running Claude Code and Codex sessions on your phone so you can tap one to switch apps when using iOS app 1.1.
- Supports key presses, modifiers, left or right modifier distinction, and clipboard paste to bypass input methods for mixed text.

You need the separate Sidekey iPhone app from the App Store, and the Mac helper asks for Accessibility permission on first launch to send keys and clicks. Do not downgrade from iOS app 1.1 to 1.0, because the older version can reset custom key layouts. In laptop keyboard mode on macOS, Caps Lock does not toggle, only the US layout works, and Shift-modifier number shortcuts like ⌘⇧3 may fail. The developer says traffic stays on your local network and nothing is sent to external servers.

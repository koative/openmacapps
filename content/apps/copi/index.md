---
name: "Copi"
summary: "Clipboard alternative that keeps copied text away from other apps; the author says other apps cannot read it."
category: "Privacy & security"
tags:
  - clipboard
  - privacy
  - security
repository: "https://github.com/s1ntoneli/Copi"
website: "https://copi.cleanclip.cc"
license: "MIT"
licenseUrl: "https://github.com/s1ntoneli/Copi/blob/main/LICENSE"
download: "https://github.com/s1ntoneli/Copi/releases"
macos: "13"
arch: both
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/s1ntoneli/Copi"
  - "https://github.com/s1ntoneli/Copi/blob/main/LICENSE"
  - "https://github.com/s1ntoneli/Copi/releases"
  - "https://copi.cleanclip.cc"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/s1ntoneli/Copi/releases/download/0.1.0/Copi-0.1.0.dmg"
    credit: "Sintone"
    license: "MIT; upstream app icon, trademarks retained"
---

If you own digital currencies or copy sensitive text and do not trust the system clipboard, Copi moves that text without placing it on the macOS pasteboard. It relies on a custom macOS service instead of the standard clipboard, so the developer says third-party apps cannot read what you copy.

You can use it in three ways. Turning on the Action Bar shows copy and paste buttons above selected text, and long-pressing a text field brings up the paste button. You can also assign dedicated copy and paste shortcuts, or override the system copy and paste shortcuts so text moves through Copi automatically.

Copi is an open-source MIT-licensed app for macOS 13 or later on both Apple silicon and Intel Macs. It is not a full clipboard manager yet: its roadmap lists clipboard history, Command-X cut, and automatic obfuscated paste as unfinished. The latest release is from May 2024, though code was pushed more recently in July 2025. The download is signed and notarized by Apple.

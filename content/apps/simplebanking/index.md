---
name: "simplebanking"
summary: "Shows your current German bank balance without decimals in the menu bar, via PSD2 Open Banking."
category: "Productivity"
tags:
  - finance
  - menu-bar
  - security
repository: "https://github.com/klotzbrocken/simplebanking"
website: "https://github.com/klotzbrocken/simplebanking"
license: "MIT"
licenseUrl: "https://github.com/klotzbrocken/simplebanking/blob/main/LICENSE"
download: "https://github.com/klotzbrocken/simplebanking/releases/latest"
macos: "13"
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/klotzbrocken/simplebanking"
  - "https://github.com/klotzbrocken/simplebanking/blob/main/LICENSE"
  - "https://github.com/klotzbrocken/simplebanking/releases/latest"
assets:
  - path: ./assets/icon.png
    source: https://github.com/klotzbrocken/simplebanking/releases/download/v2.0.9/simplebanking-2.0.9.dmg
    credit: simplebanking contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Glance at the menu bar to check your booked German bank balance without decimals. Click it to view recent transactions, categories, merchant logos, and a monthly spending and income heatmap. Connections run through YAXI's PSD2 Open Banking service to supported banks in Germany.

- Finds your bank from an IBAN during setup and handles push-TAN and OAuth redirects.
- Refreshes every four hours by default, with a custom interval and manual refresh option.
- Sends normal or instant bank transfers, with per-transfer choice between automatic, instant only, and normal.
- Ships signed and notarized, with silent Sparkle updates.

API calls travel over HTTPS through YAXI to your bank. Session tokens sit in UserDefaults, while credentials are stored in a mode-600 file encrypted with AES-GCM and PBKDF2-SHA256. The master password stays in the Keychain, and the developer says credentials and IBANs never enter log files.

The app needs macOS 13 or later. Building from source requires Xcode Command Line Tools, Swift 5.9 or later, and your own YAXI API credentials. Ad-hoc self-builds run, but the balance widget stays empty without a matching app group and Developer ID signing.

---
name: "FastRevers"
summary: "Corrects words typed in the wrong keyboard layout between English and Russian, Ukrainian or Hebrew."
category: "Utilities"
tags:
  - "keyboard"
  - "keyboard-customization"
  - "languages"
  - "menu-bar"
  - "cross-platform"
alternativeTo:
  - "punto-switcher"
repository: "https://github.com/U-Said/FastRevers"
website: "https://fastrevers.com"
license: "MIT"
licenseUrl: "https://github.com/U-Said/FastRevers/blob/main/LICENSE"
download: "https://github.com/U-Said/FastRevers/releases/latest"
freeDownload: true
macos: "11"
arch: "both"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/U-Said/FastRevers"
  - "https://github.com/U-Said/FastRevers/releases/tag/v2.5.0"
  - "https://fastrevers.com"
  - "https://github.com/U-Said/FastRevers/blob/main/README.md"
  - "https://github.com/U-Said/FastRevers/blob/main/PRIVACY.md"
  - "https://github.com/U-Said/FastRevers/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/U-Said/FastRevers/blob/main/macos/LS.iconset/icon_512x512.png", "credit": "FastRevers contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Type `ghbdtn` with the English layout on and FastRevers turns it into «привет» when you press Space, then switches the layout for the next word. It pairs English with Russian, Ukrainian or Hebrew, using the input sources you have set up in macOS.

When it misses a word, press Shift twice and the last one is converted. With text selected, the same gesture converts the selection. If it corrects something it should have left alone, undo it, and the word joins a list of exceptions.

- Automatic correction can be turned off, which leaves only the double Shift.
- Two capitals at the start of a word can be fixed as well.
- The right Command key can switch layouts.

Punto Switcher, the app most people know for this, belongs to Yandex and is closed source. FastRevers keeps only the current word in memory, writes down nothing except your exceptions, and never sends what you type. It connects only to look for updates, if you agree.

One caveat applies to the Mac version. It passes automated checks, but the developer had not yet tried it by hand on a real Mac when version 2.5.0 came out, so test it on something unimportant.

Accessibility access is required, and may have to be granted again after an update. The universal app needs macOS 11 or later. It is ad-hoc signed and not notarized, so use Open Anyway in Privacy & Security. The project was called LiteSwitcher, and unrelated repositories offer malware under that old name. Download only from its own release page.

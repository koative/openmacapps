---
name: "#HEX"
summary: "Copies the HEX code of any pixel on the screen with a shortcut and one click."
category: "Design"
tags:
  - "color-picker"
  - "color"
  - "design"
  - "keyboard-shortcuts"
repository: "https://github.com/geragarazagh/hex"
website: "https://geragaraza.com/apps/hex/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/hex/blob/main/LICENSE"
download: "https://github.com/geragarazagh/hex/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/hex"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/hex"
  - "https://github.com/geragarazagh/hex/releases/tag/v0.6"
  - "https://geragaraza.com/apps/hex/"
  - "https://github.com/geragarazagh/hex/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/hex/blob/main/skills/hex/SKILL.md"
  - "https://github.com/geragarazagh/hex/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/hex/blob/main/docs/icon.png", "credit": "#HEX contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Press the shortcut, and the magnifier that macOS uses in its own color panel appears at the pointer. Click a pixel and its code, such as `#1F2328`, is on the clipboard. Escape cancels.

That is the entire app. #HEX has no palettes, no history of picked colors and no other formats, so there is no choice to make between the click and the paste. Codes are written in sRGB, the color space that web pages and most design tools expect. The settings window holds the shortcut and a switch for opening at login, and there is no menu bar icon.

Most color pickers ask for Screen Recording, because they read the picture of the screen themselves. This one relies on the system magnifier, which needs no permission, and the shortcut needs none either.

In Terminal, `hex-cli pick` opens the same magnifier and prints the code, which makes it usable in a script. If you want lowercase letters or RGB values, the format is a single function in the source, and the project builds without Xcode.

Version 0.6 needs an Apple silicon Mac with macOS 13 or later, and the build is signed and notarized.

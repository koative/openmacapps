---
name: "Retyper"
summary: "Retypes words entered in the wrong keyboard layout, between English, Russian and Ukrainian."
category: "Utilities"
tags:
  - "keyboard"
  - "keyboard-layout"
  - "typing"
  - "cyrillic"
alternativeTo:
  - "punto-switcher"
repository: "https://github.com/geragarazagh/retyper"
website: "https://geragaraza.com/apps/retyper/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/retyper/blob/main/LICENSE"
download: "https://github.com/geragarazagh/retyper/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/retyper"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/retyper"
  - "https://github.com/geragarazagh/retyper/releases/tag/v0.9"
  - "https://geragaraza.com/apps/retyper/"
  - "https://github.com/geragarazagh/retyper/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/retyper/blob/main/skills/retyper/SKILL.md"
  - "https://github.com/geragarazagh/retyper/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/retyper/blob/main/docs/icon.png", "credit": "Retyper contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

You type `ghbdtn`, and Retyper turns it into «привет» and switches the layout, so the next word comes out right. It works while you type, in any app, for English, Russian and Ukrainian. Press Option twice to convert a word yourself, or a selection, and press again to step through the other installed languages and back to what you typed.

Punto Switcher is the usual tool for this job. Retyper covers three languages only, keeps no typing diary and has a single small window.

- Words listed as exceptions are left alone.
- A word you convert by hand twice in the same way is remembered.
- A word typed with Caps Lock on by accident is put right too.
- Password fields and password prompts in a terminal are skipped.
- While a remote desktop or a virtual machine is in front, keys pass through untouched.

Recognition uses word lists stored inside the app, and no text leaves the Mac. The only thing written to disk besides the settings is the exceptions file, which you can edit by hand. `retyper-cli fix` converts text from Terminal.

Retyper needs the Accessibility permission to replace what you typed. Version 0.9 runs on Apple silicon Macs with macOS 13 or later, and the build is signed and notarized.

---
name: "AURA Switcher"
summary: "Retypes words typed in the wrong keyboard layout when you press Space, or converts the last word or a selection on a double Shift."
category: "Utilities"
tags:
  - keyboard
  - languages
  - input
  - menu-bar
alternativeTo:
  - punto-switcher
repository: "https://github.com/klbk/aura-switcher-app"
website: "https://klbk.github.io/aura-switcher/"
license: "GPL-3.0"
licenseUrl: "https://github.com/klbk/aura-switcher-app/blob/main/LICENSE"
download: "https://github.com/klbk/aura-switcher/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-13"
verified: "2026-12-13"
sources:
  - "https://github.com/koative/openmacapps/issues/120"
  - "https://github.com/klbk/aura-switcher-app"
  - "https://github.com/klbk/aura-switcher-app/blob/main/LICENSE"
  - "https://github.com/klbk/aura-switcher-app/blob/main/build.sh"
  - "https://github.com/klbk/aura-switcher-app/blob/main/updater.swift"
  - "https://github.com/klbk/aura-switcher"
  - "https://github.com/klbk/aura-switcher/releases/tag/v0.12-beta"
  - "https://klbk.github.io/aura-switcher/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/klbk/aura-switcher/releases/download/v0.12-beta/AURA-Switcher-mac.zip
    credit: AURA Switcher contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Type "ghbdsn" with the English layout active when you meant Ukrainian, press Space, and AURA Switcher deletes the word, retypes it as "привіт" and switches the layout. A double tap on Shift converts the last word or the selected text instead. Auto-correction covers 49 languages with the macOS dictionary or a bundled language model. It works between any layouts you have enabled in System Settings.

- Exclusions turn it off in chosen apps, and it pauses itself in games.
- An app can be bound to a layout, such as English for Terminal, which also stops auto-correction there.
- A personal word list keeps slang and short words from being changed.
- The correction key can be a double Control or double Option tap instead of Shift.

Punto Switcher fixes the same typing mistake, but its code is closed. AURA's source is public under GPL-3.0, which lets anyone check an app that sees every keystroke. There are Windows and Linux versions too.

AURA reads every key you press to track the current word, and it skips password fields. Converting a selection copies it with Command-C and then puts your clipboard back. The app goes online only when you choose Check for updates. It then reads a version file from klbk.github.io, downloads the new build from the project's GitHub releases and installs it only if it carries the same signature. Its system log records letter counts, language codes and the frontmost app's bundle ID, not the words themselves.

Version 0.12 is a beta, a Universal build for Apple silicon and Intel that needs macOS 13 or later. It is signed with the developer's own certificate and is not notarized, so you allow it in System Settings on first launch. It needs Accessibility and Input Monitoring, and it adds itself as a login item on first launch.

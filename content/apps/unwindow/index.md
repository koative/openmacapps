---
name: "Unwindow"
summary: "Hides every window on every Space, full screen included, with one shortcut or a click on a yellow button."
category: "Utilities"
tags:
  - "window-management"
  - "desktop"
  - "keyboard-shortcuts"
  - "privacy"
repository: "https://github.com/geragarazagh/unwindow"
website: "https://geragaraza.com/apps/unwindow/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/unwindow/blob/main/LICENSE"
download: "https://github.com/geragarazagh/unwindow/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/unwindow"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/unwindow"
  - "https://github.com/geragarazagh/unwindow/releases/tag/v0.4"
  - "https://geragaraza.com/apps/unwindow/"
  - "https://github.com/geragarazagh/unwindow/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/unwindow/blob/main/skills/unwindow/SKILL.md"
  - "https://github.com/geragarazagh/unwindow/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/unwindow/blob/main/docs/icon.png", "credit": "Unwindow contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Press Control-Option-Escape and only the desktop is left. Unwindow hides every app on every Space at once, and windows in full screen are taken out of it first. The Show Desktop gesture of macOS pushes windows aside for a moment; here the apps are really hidden, and they stay that way until you ask for them.

A second way is the mouse. Hold Control and Shift and click the yellow minimize button of any window, and all of them go, not that one alone. Both the shortcut and the modifier keys can be changed, and the click can be switched off.

Bringing things back is left to macOS: click an app in the Dock or pick it with Command-Tab. There is no command that restores the whole arrangement in one step, and an app taken out of full screen comes back as a normal window.

The shortcut works without any permission. Accessibility is needed for the yellow button and for windows in full screen, and macOS asks for it the first time it matters. `unwindow-cli clear` does the job from Terminal and prints what was hidden and what is left.

Version 0.4 needs an Apple silicon Mac with macOS 13 or later, and the build is signed and notarized.

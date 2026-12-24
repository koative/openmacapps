---
name: "StayAwake"
summary: "Keeps a Mac awake from the menu bar, even with the lid closed, during long-running AI agent jobs."
category: "Utilities"
tags:
  - menu-bar
  - coding-agents
  - sleep
alternativeTo:
  - amphetamine
repository: "https://github.com/TY-teo/StayAwake"
website: "https://ty-teo.github.io/StayAwake/"
license: "MIT"
licenseUrl: "https://github.com/TY-teo/StayAwake/blob/main/LICENSE"
download: "https://github.com/TY-teo/StayAwake/releases/latest"
macos: "26"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/TY-teo/StayAwake"
  - "https://github.com/TY-teo/StayAwake/blob/main/LICENSE"
  - "https://github.com/TY-teo/StayAwake/releases/latest"
  - "https://ty-teo.github.io/StayAwake/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/TY-teo/StayAwake/main/Resources/AppIcon.png"
    credit: "TY-teo"
    license: "MIT (repository); upstream app icon, trademarks retained"
---

Before you close the lid on an overnight Claude Code, OpenAI Codex, or Cursor run, turn on StayAwake from the menu bar. It prevents idle system sleep on battery or power, with no Dock icon. Unlike Amphetamine, which is closed-source, StayAwake is MIT-licensed.

- Let the display dim and sleep while tasks keep running, or force the screen to stay on.
- Pick a timer of 30, 60, 120, or 300 minutes, or leave it on indefinitely.
- Enable lid-closed mode to run `pmset -a disablesleep 1`, keeping the Mac awake without an external display.
- Add an optional `/etc/sudoers.d/stayawake` rule for password-free `pmset -a disablesleep 1` and `0` toggles, removable in the same panel.
- Quit to restore normal sleep; after a crash, relaunching automatically resets `disablesleep`.

On Apple silicon, lid-closed sleep is partly hardware-gated. Reliability is highest on power or with an external display, so test with a real job first. Overnight, heat is the main risk; keep airflow open and prefer allowing the screen off.

StayAwake requires macOS 26 or later on Apple silicon or Intel. The release is ad-hoc signed and not notarized, so Gatekeeper blocks the first launch until you approve it in System Settings or run `xattr` in Terminal.

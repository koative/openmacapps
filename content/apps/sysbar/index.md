---
name: "Sysbar"
summary: "Collects a system monitor, window switcher, command bar and other small tools around the notch."
category: "Utilities"
tags:
  - notch
  - menu-bar
  - system-monitor
  - app-switcher
  - window-management
  - clipboard-manager
alternativeTo:
  - istat-menus
repository: "https://github.com/Atanur/sysbar"
website: "https://sysbar.atanur.dev"
license: "MIT"
licenseUrl: "https://github.com/Atanur/sysbar/blob/main/LICENSE"
download: "https://github.com/Atanur/sysbar/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
homebrew: atanur/sysbar/sysbar
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Atanur/sysbar"
  - "https://github.com/Atanur/sysbar/blob/main/LICENSE"
  - "https://github.com/Atanur/sysbar/releases/tag/v0.26.0"
  - "https://sysbar.atanur.dev"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Atanur/sysbar/blob/main/Resources/AppIcon.icns
    credit: Sysbar contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Sysbar starts as a system monitor and grows only as far as you let it. Processor, graphics, memory, power, disk and network appear in the menu bar or in an island around the notch, each with a graph and the busiest apps. Everything else is an extension that is off until you choose it.

- A switcher on Command+Tab shows every window on every desktop.
- Window arranging covers halves, thirds, quarters and saved layouts from the keyboard.
- The Command Bar on Command+Space opens apps and files, calculates and converts units.
- Dictation and meeting notes turn speech into text with Whisper models on the Mac.
- Clipboard history, file stashes, focus timers, keep awake, fan control and screen text recognition can be added too.
- Another extension shows how much of your Claude Code, Codex or Copilot limits is used.

iStat Menus goes deeper into sensors and weather, while Sysbar spends its effort on replacing several separate utilities. You can also write extensions in JavaScript, each limited to the access you allow.

Permissions depend on what you enable. Window tools need Accessibility, previews and meetings need to record the screen or audio, and setting fan speeds by hand can make a Mac run hot. There is no account and no analytics. Sysbar looks for updates every 30 minutes, which can be turned off, and speech models are separate downloads.

Version 0.26.0 is notarized by Apple and needs an Apple silicon Mac with macOS 14 or later. Its interface follows the system in 13 languages.

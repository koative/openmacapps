---
name: "HyperTray"
summary: "Gives USB devices, servers, websites and your own scripts a status item each in the menu bar."
category: "Utilities"
tags:
  - menu-bar
  - monitoring
  - usb
  - network
  - automation
repository: "https://github.com/HyperTray/hypertray"
website: "https://hypertray.app/"
license: "MIT"
licenseUrl: "https://github.com/HyperTray/hypertray/blob/main/LICENSE"
download: "https://github.com/HyperTray/hypertray/releases/latest"
freeDownload: true
macos: "13"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/HyperTray/hypertray"
  - "https://github.com/HyperTray/hypertray/blob/main/LICENSE"
  - "https://github.com/HyperTray/hypertray/releases/tag/v1.2.0"
  - "https://hypertray.app/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/HyperTray/hypertray/blob/main/Resources/AppIcon.icns
    credit: HyperTray contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

HyperTray turns the checks you repeat all day into icons in the menu bar. Every check has its own item, so one look tells you whether the audio interface is plugged in or the server answers.

- USB shows whether chosen devices are connected.
- Ping reports if a host responds, how fast, and how it did recently.
- Website follows up to six addresses and their latest availability.
- Script runs your own shell script on a schedule and displays its text or an icon.

The script type is where the app opens up. A script prints a short piece of JSON with up to ten characters of text and the name of an icon. It can also fill a menu with up to 30 rows and add buttons, each tied to a Bash file you selected in the settings. The project has examples for builds on GitHub Actions and for disk space.

Scripts run with your own rights, without a sandbox. Only use files you have read, and keep them in a folder that other programs do not write to. Someone who wants graphs of processor load or temperature will not find them here, unless a script supplies the values.

Monitors are created in the app or in a JSON file that is reloaded after each change. A button copies instructions for Codex or Claude Code, so an assistant can write the setup. There is no account and no analytics. Network traffic goes to the hosts you enter and to GitHub for updates.

Version 1.2.0 is notarized by Apple. The published build is for Apple silicon and needs macOS 13 or later.

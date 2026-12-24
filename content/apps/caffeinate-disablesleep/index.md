---
name: "caffeinate & disablesleep"
summary: "Menu bar switch that keeps a Mac awake for timed sessions, optionally with the screen on or the lid closed."
category: "Utilities"
tags:
  - menu-bar
  - sleep
  - power
alternativeTo:
  - amphetamine
repository: "https://github.com/demiaochen/caffeinate-disablesleep"
website: "https://cnd.demiao.cc"
license: "MIT"
licenseUrl: "https://github.com/demiaochen/caffeinate-disablesleep/blob/main/LICENSE"
download: "https://github.com/demiaochen/caffeinate-disablesleep/releases/latest"
macos: "14"
arch: both
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/demiaochen/caffeinate-disablesleep"
  - "https://github.com/demiaochen/caffeinate-disablesleep/blob/main/LICENSE"
  - "https://github.com/demiaochen/caffeinate-disablesleep/releases"
  - "https://cnd.demiao.cc"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/demiaochen/caffeinate-disablesleep/main/Branding/icon-1024.png"
    credit: "Demiao Chen"
    license: "MIT; upstream app icon, trademarks retained"
---

Start a timed session from the menu bar to keep your Mac awake, or pick infinity to run until you stop it. Choosing a duration begins the session immediately. Right-click the menu bar icon to toggle it without opening the panel. Turn on "Also keep screen on" when the display should stay lit; otherwise it can still sleep. The icon shows the state: a filled or hollow moon for the screen, a dot for a timer, and an underline for lid lock.

A normal session does not stop sleep when you shut the lid. Turn on "Stay awake with lid closed" to set `pmset -a disablesleep 1`. That setting persists until you disable it or quit normally, even after a timed session ends. The first time you use it, macOS asks for an administrator password to install a sudoers rule limited to toggling `disablesleep`. Manage or remove that rule in settings (`⌘,`). A closed Mac can trap heat while running, so keep it ventilated.

Sessions hold the same power assertions as `caffeinate -disu` directly, with no separate process, so macOS releases them if the app exits. The panel shows the equivalent commands and follows Terminal changes. It runs no polling when closed, requires macOS 14 or later on Apple silicon or Intel, and is an open-source alternative to Amphetamine. Releases are signed with a Developer ID and notarized.

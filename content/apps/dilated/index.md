---
name: Dilated
summary: Keeps your Mac awake with timers, triggers and a command-line tool, with an optional closed-lid mode.
category: Utilities
tags:
  - menu-bar
  - sleep
  - automation
  - cli
alternativeTo:
  - amphetamine
repository: https://github.com/CodesWhat/dilated
website: https://dilated.app
license: MIT
licenseUrl: https://github.com/CodesWhat/dilated/blob/main/LICENSE
download: https://github.com/CodesWhat/dilated/releases/latest
freeDownload: true
macos: '26'
arch: apple-silicon
homebrew: codeswhat/tap/dilated
featured: false
added: '2026-12-24'
verified: '2026-12-24'
sources:
  - https://github.com/CodesWhat/dilated
  - https://github.com/CodesWhat/dilated/blob/v2.4.0/README.md
  - https://github.com/CodesWhat/dilated/blob/v2.4.0/LICENSE
  - https://github.com/CodesWhat/dilated/releases/tag/v2.4.0
  - https://apps.apple.com/us/app/amphetamine/id937984704
assets:
  - path: ./assets/icon.png
    source: https://github.com/CodesWhat/dilated/blob/v2.4.0/packaging/Dilated.icns
    credit: Dilated contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Click Dilated in the menu bar, pick a duration and your Mac stays awake until the time is up. You can also type `2h30` or `until 5pm`, hold indefinitely, or let a download keep the hold going.

Triggers start holds on their own. A rule can watch for things such as:

- running apps or processes
- power, displays and Wi-Fi networks
- calendar events, CPU load or idle time

The `dilated` command line tool starts and stops holds from scripts. Dilated can also install hooks for coding agents such as Claude Code and Codex, so a long task is not cut off by sleep.

Closed-lid mode is optional and needs an administrator account. You install a narrow sudo rule once, which lets the app run two `pmset` commands. If your Mac restarts during a closed-lid session, a login item restores normal sleep the next time you log in. With that item turned off, open Dilated to check.

A battery floor and a Low Power Mode guard can end holds early. History and statistics stay on your Mac.

Amphetamine also has triggers. Dilated differs by publishing its source under MIT and by shipping the command line tool and agent hooks. It needs macOS 26 or later on Apple silicon.

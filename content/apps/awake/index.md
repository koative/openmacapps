---
name: "Awake"
summary: "Keeps your Mac awake with the lid closed by toggling pmset disablesleep from the menu bar, with a narrow sudoers rule."
category: "Utilities"
tags:
  - menu-bar
  - power
  - sleep
  - keep-awake
alternativeTo:
  - amphetamine
repository: "https://github.com/pistachionet/awake"
website: "https://pistachionet.github.io/awake/"
license: "MIT"
licenseUrl: "https://github.com/pistachionet/awake/blob/main/LICENSE"
download: "https://github.com/pistachionet/awake/releases"
macos: "13"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/pistachionet/awake"
  - "https://github.com/pistachionet/awake/blob/main/LICENSE"
  - "https://github.com/pistachionet/awake/releases"
  - "https://pistachionet.github.io/awake/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/pistachionet/awake/main/Resources/AppIcon.icns"
    credit: "pistachionet"
    license: "MIT; upstream app icon, trademarks retained"
---

Close your MacBook lid while downloads, builds, local dev servers, SSH sessions, Docker jobs, music, or coding agents keep running. Unlike `caffeinate`, which sets temporary sleep-prevention assertions, Awake changes the macOS `SleepDisabled` power setting through `pmset`. As an alternative to Amphetamine, it is not limited to the App Store.

Changing power settings with `pmset` requires root, so you approve a one-time admin grant from the cup icon in the menu bar. That writes a rule at `/etc/sudoers.d/awake` permitting only `/usr/bin/pmset -a disablesleep 1` and `/usr/bin/pmset -a disablesleep 0` without a password. Nothing else gets passwordless root access, and Awake itself runs without root privileges.

- Toggle lid-close sleep off or on with Keep awake with lid closed, or enable Launch at login.
- Pick Remove permission to re-enable normal sleep and delete the sudoers rule; quitting also restores normal sleep.
- Install with `brew install --cask pistachionet/awake/awake`, and uninstall with `brew uninstall --zap awake` to remove `/etc/sudoers.d/awake` too.
- Build from source using `bash scripts/build.sh`; if Gatekeeper blocks the unsigned local build, right-click and choose Open.

Awake requires macOS 13 or later. With lid-close sleep off, your battery drains faster and the internal display may stay on, so turn brightness down before closing the lid. Avoid long heavy CPU or GPU work while closed, especially in a bag. macOS can still force sleep at critically low battery.

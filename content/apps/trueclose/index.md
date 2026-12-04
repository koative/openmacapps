---
name: "TrueClose"
summary: "Quits an app when you close its last window, the way Windows does, with a delay and lists of apps to include or skip."
category: "Utilities"
tags:
  - menu-bar
  - window-management
  - dock
  - memory
repository: "https://github.com/nhatnam7kz/TrueClose"
website: "https://trueclose.hoangnhatnamiq.workers.dev"
license: "MIT"
licenseUrl: "https://github.com/nhatnam7kz/TrueClose/blob/main/LICENSE"
download: "https://github.com/nhatnam7kz/TrueClose/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "nhatnam7kz/tap/trueclose"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/nhatnam7kz/TrueClose"
  - "https://github.com/nhatnam7kz/TrueClose/blob/main/LICENSE"
  - "https://github.com/nhatnam7kz/TrueClose/releases/tag/v2.0.0"
  - "https://github.com/nhatnam7kz/homebrew-tap/blob/main/Casks/trueclose.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/nhatnam7kz/TrueClose/releases/download/v2.0.0/TrueClose.dmg
    credit: TrueClose contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

TrueClose changes what the red close button does on a Mac. Normally, closing an app's last window leaves the app running in the Dock. With TrueClose running, the app quits after a short delay you choose, so idle apps stop holding memory and the Dock only shows what you are using.

Some apps should keep running with no windows, such as music players and menu bar tools. TrueClose handles them with rules:

- A blacklist of apps it never quits, or a whitelist of the only apps it quits.
- A delay before quitting, so a quick close and reopen does not end the app.
- Pause and resume from the menu bar, and launch at login.
- An option to hide the menu bar icon, with Option-Shift-A to reopen Settings.

To count an app's open windows, TrueClose needs the Accessibility permission, and its first launch links to the right pane in System Settings.

It needs macOS 13 or later. Version 2.0.0 comes as a DMG or a PKG with an Apple silicon build only. It is not notarized, so you clear the first-launch block in Privacy and Security or with `xattr`. A Homebrew tap from the developer installs it too.

---
name: "CleanOverride"
summary: "Hides the menu bar pill that macOS 27.3 shows while apps hold Protection Override access."
category: "Utilities"
tags:
  - menu-bar
  - customization
repository: "https://github.com/getguruhat/CleanOverride"
website: "https://guruhat.com/apps/cleanoverride/"
license: "MIT"
licenseUrl: "https://github.com/getguruhat/CleanOverride/blob/main/LICENSE"
download: "https://github.com/getguruhat/CleanOverride/releases/latest"
freeDownload: true
macos: "27.3"
arch: apple-silicon
notarized: false
homebrew: getguruhat/tap/cleanoverride
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/getguruhat/CleanOverride"
  - "https://github.com/getguruhat/CleanOverride/blob/main/LICENSE"
  - "https://github.com/getguruhat/CleanOverride/releases/tag/v0.2.0"
  - "https://support.apple.com/149699"
  - "https://guruhat.com/apps/cleanoverride/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/getguruhat/CleanOverride/blob/main/assets/AppIcon.icns
    credit: CleanOverride contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

CleanOverride removes a security indicator from the menu bar. Since version 27.3, macOS shows a pill with a number while apps hold System & App Protection Override, the permission formerly called Accessibility. The number tells you how many apps have it, and a second icon takes over when Live Activities are turned off.

One switch hides both, and turning it off brings them back. Command-line options limit it to one of the two, hide or keep the icon of a chosen app, or show a play button while audio is running.

Consider what you give up. Apps with this permission can control the Mac, read every window and record keystrokes. The indicator is how you notice one you did not expect, and harmful software benefits from its absence. Hiding it changes no permission: every app keeps the access it had. Review the list under Privacy & Security in System Settings first, remove what you do not recognise and return to it from time to time. Newer macOS versions also have their own switch for individual apps in that list.

CleanOverride works through a background helper that starts at login and calls private macOS interfaces. No administrator rights are used and System Integrity Protection stays on, but an update from Apple can stop it working. An optional extra for clicks on the clock asks for more access and can be left out.

Version 0.2.0 needs an Apple silicon Mac with macOS 27.3 or later. The app is ad-hoc signed and not notarized, so macOS blocks it until you choose Open Anyway. To remove it completely, turn the switch off first, then run its uninstall command.

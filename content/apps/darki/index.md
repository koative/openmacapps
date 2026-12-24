---
name: "Darki"
summary: "Switches macOS between Light and Dark mode on a schedule, with a manual menu bar toggle and launch at login."
category: "Utilities"
tags:
  - menu-bar
  - display
  - themes
  - automation
repository: "https://github.com/Kitround/Darki"
website: "https://github.com/Kitround/Darki"
license: "MIT"
licenseUrl: "https://github.com/Kitround/Darki/blob/main/LICENSE"
download: "https://github.com/Kitround/Darki/releases"
macos: "14.6"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Kitround/Darki"
  - "https://github.com/Kitround/Darki/blob/main/LICENSE"
  - "https://github.com/Kitround/Darki/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Kitround/Darki/main/icon.png"
    credit: "Kitround"
    license: "MIT; upstream app icon, trademarks retained"
---

Click the menu bar icon to flip macOS between Light and Dark mode. Or set hours for automatic switching. After a restart, Darki applies Dark mode when the Mac boots during the scheduled dark hours. It offers a launch-at-login option, and the SwiftUI interface is translated into English, French, Spanish, Italian, German, Simplified Chinese, Japanese, and Korean.

The README calls for macOS 14.0 Sonoma or later, and the minimum recorded for Darki is macOS 14.6. Because Darki comes from outside the App Store, macOS may block the first launch, so go to Security & Privacy settings and click Open Anyway next to the Darki prompt.

Darki needs Automation permission for System Events. That lets it change system appearance. If no prompt appears at first launch, enable System Events for Darki in the Automation list under Privacy settings. Without that permission, Darki cannot toggle Light or Dark mode.

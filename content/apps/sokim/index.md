---
name: "SokIM"
summary: "Types Korean and English from one input source, built to switch between the two without delay."
category: "Utilities"
tags:
  - input
  - keyboard
  - languages
repository: "https://github.com/kiding/SokIM"
website: "https://github.com/kiding/SokIM"
license: "GPL-3.0"
licenseUrl: "https://github.com/kiding/SokIM/blob/main/LICENSE"
download: "https://github.com/kiding/SokIM/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: true
homebrew: sokim
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/kiding/SokIM"
  - "https://github.com/kiding/SokIM/blob/main/LICENSE"
  - "https://github.com/kiding/SokIM/releases/tag/v1.3.4"
assets:
  - path: ./assets/icon.png
    source: https://github.com/kiding/SokIM/blob/main/SokIM/Assets.xcassets/AppIcon.appiconset/icon_256x256@2x@2x.png
    credit: SokIM contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

SokIM handles Korean and English in a single input source, so changing language does not wait for macOS to swap one source for another. That wait is what often leaves the first letters of a word in the wrong script when you type quickly.

You keep typing in the same place, and the input method decides whether a key becomes Hangul or a Latin letter. Its Korean name is 속 입력기.

Setup takes a few steps, and the instructions are written in Korean. Run the package, then open Keyboard in System Settings, edit the input sources and add SokIM, which macOS files under English. Choose it from the input menu afterwards. Two permissions follow: Input Monitoring and Accessibility. Together they let the app see every key pressed on the Mac, which is how it catches the language key early. Consider that access before you grant it. The source is public for anyone who wants to look at how the keys are handled.

To remove it, delete the input source, log out and back in, withdraw both permissions and then remove the app from the Input Methods folder. A debug mode in the menu writes details to the system log, so leave it off in normal use.

Version 1.3.4 is a universal build for Apple silicon and Intel, notarized by Apple, and needs macOS 13 or later.

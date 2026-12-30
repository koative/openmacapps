---
name: CapyBar
summary: Hides the menu bar icons you choose and opens them from a small searchable panel.
category: Utilities
tags:
  - menu-bar
  - menu-bar-manager
  - notch
repository: https://github.com/stepn1k/CapyBar
website: https://stepn1k.github.io/CapyBar/
license: MIT
licenseUrl: https://github.com/stepn1k/CapyBar/blob/main/LICENSE
download: https://github.com/stepn1k/CapyBar/releases/latest
freeDownload: true
macos: '27'
arch: apple-silicon
homebrew: capybar
alternativeTo:
  - bartender
featured: false
added: '2026-12-30'
verified: '2026-12-30'
sources:
  - https://github.com/stepn1k/CapyBar
  - https://github.com/stepn1k/CapyBar/blob/70fdc87dd8608dfedbe5d10cb6a391d52b5c1a86/README.md
  - https://github.com/stepn1k/CapyBar/blob/70fdc87dd8608dfedbe5d10cb6a391d52b5c1a86/SECURITY.md
  - https://github.com/stepn1k/CapyBar/blob/70fdc87dd8608dfedbe5d10cb6a391d52b5c1a86/docs/HOW_IT_WORKS.md
  - https://github.com/stepn1k/CapyBar/blob/main/LICENSE
  - https://github.com/stepn1k/CapyBar/releases/tag/v0.13.0
  - https://stepn1k.github.io/CapyBar/
assets:
  - path: ./assets/panel.webp
    source: https://github.com/stepn1k/CapyBar/blob/70fdc87dd8608dfedbe5d10cb6a391d52b5c1a86/docs/system.png
    credit: stepn1k
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/stepn1k/CapyBar/blob/70fdc87dd8608dfedbe5d10cb6a391d52b5c1a86/Resources/AppIcon.icns
    credit: stepn1k
    license: MIT; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/panel.webp
    alt: The CapyBar panel below the menu bar, with six hidden app icons and a settings button.
    source: https://github.com/stepn1k/CapyBar/blob/70fdc87dd8608dfedbe5d10cb6a391d52b5c1a86/docs/system.png
    credit: stepn1k
icon: ./assets/icon.png
---

Turn on Hide for an app, and its icon leaves the menu bar. Click the capybara to see the hidden ones and open their menus as before. A shortcut opens the same panel, where you type part of a name and press Return. With fewer icons in the bar, the ones stuck behind the notch have room again.

CapyBar uses the switches macOS itself has under Menu Bar in System Settings. Control Center, Focus and Live Activities therefore keep working. It hides whole apps, though, so an app with two icons loses both. Bartender can treat single items separately and does much more, such as showing an icon only when it changes.

Setup needs the Accessibility permission for all apps, called System & App Protection Override from macOS 27.3. You also pick the protected file that holds the menu bar switches. The developer lists what is read and changed there, and says that window contents and keystrokes are not.

One option deserves care. From macOS 27.3, an indicator shows when an app controls your Mac, and CapyBar can hide it. You then no longer see when any app does so, including a malicious one. It is off by default, and leaving it off is the safer choice.

Apple doesn't document the menu bar file, so a macOS update can stop the hiding until CapyBar is updated. Quitting brings every icon back. CapyBar needs macOS 27 or later on Apple silicon. The developer says it is signed and notarized. It goes online only to check for updates.

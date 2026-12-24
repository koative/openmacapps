---
name: "Wortuhr"
summary: "Word clock on a letter grid that runs as a Mac screen saver, with eight language variants."
category: "Utilities"
tags:
  - screensaver
  - desktop
  - customization
repository: "https://github.com/Diavolezza/wortuhr"
website: "https://diavolezza.github.io/wortuhr/"
license: "MIT"
licenseUrl: "https://github.com/Diavolezza/wortuhr/blob/main/LICENSE"
download: "https://github.com/Diavolezza/wortuhr/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/Diavolezza/wortuhr"
  - "https://github.com/Diavolezza/wortuhr/blob/main/LICENSE"
  - "https://github.com/Diavolezza/wortuhr/releases/latest"
  - "https://diavolezza.github.io/wortuhr/"
---

Turn your Mac screen into a word clock that spells out the time on an 11 by 10 letter grid. A small bar in one cell of the last column tracks the minutes between five-minute steps, filling by one quarter per minute and resetting on the next word change. When switched off, that cell displays its letter.

On the Mac, Wortuhr runs as a screen saver you select in System Settings. On first start the clock uses the Mac's language, and Copy and Paste transfer your settings as one line of text. A companion app with widgets is also on the App Store in Europe.

- Choose from standard German, Swiss German, southern German, British English, American English, French, Italian, and Spanish.
- Adjust colors, typeface, size, the minute bar, burn-in protection, and main-display-only mode.
- Test languages, colors, and sizes in the browser prototype, which can copy settings as JSON.
- Run `./diag.sh` from the repository to collect recent system logs and crash reports if something fails.

The screen saver requires macOS 13 or later on Apple silicon or Intel and is signed and notarized by Apple. On macOS 26, a system bug opens the Options dialog only once per System Settings session, so quit and reopen System Settings to change settings again. On macOS 26 and later, System Settings also shows a default swirl instead of the thumbnail for newly installed screen savers. The App Store app needs macOS 14 or later, has no ads, and collects no data.

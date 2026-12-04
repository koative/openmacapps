---
name: "Harbofly"
summary: "Finds build artifacts and developer caches such as node_modules and DerivedData from the menu bar and moves them to the Trash."
category: "Developer tools"
tags:
  - disk-cleaner
  - cleanup
  - storage
  - developer-utilities
  - menu-bar
repository: "https://github.com/carloshpdoc/Harbofly"
website: "https://harbofly.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/carloshpdoc/Harbofly/blob/main/LICENSE"
download: "https://github.com/carloshpdoc/Harbofly/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "carloshpdoc/tap/harbofly"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/carloshpdoc/Harbofly"
  - "https://github.com/carloshpdoc/Harbofly/blob/main/LICENSE"
  - "https://github.com/carloshpdoc/Harbofly/releases/tag/v1.17.0"
  - "https://harbofly.app"
  - "https://github.com/carloshpdoc/homebrew-tap/blob/main/Casks/harbofly.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/carloshpdoc/Harbofly/blob/main/Assets/Harbofly.icns
    credit: Harbofly contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Harbofly scans the places where development work piles up on disk and shows how much you can get back. Open it from the menu bar and it lists `node_modules`, `build` and `.build` folders, Xcode DerivedData, Docker data and the caches of SwiftPM, Homebrew, Yarn, pip and Gradle. You do not configure any paths first.

Findings are grouped by risk, from safe caches that rebuild themselves to items worth a second look. A clean moves the selection to the Trash by default, so you can put things back. Harbofly also spots projects you have not touched in a while and warns when one still has unpushed Git work.

The app binary doubles as a command-line tool. `harbofly scan` lists what it found with sizes, and `harbofly clean` only ever touches the safe tier. Further commands index an external drive and compare it with another disk to find copies that already exist elsewhere.

The developer says it sends only anonymous usage statistics, such as events, gigabytes recovered and the Mac model, and no personal data. The code that sends them is in the repository for review.

The disk image is notarized and built for Apple silicon, and needs macOS 14 Sonoma or later. The interface comes in seven languages, among them English, Portuguese, Spanish, French, German, Chinese and Korean.

---
name: "Lumio"
summary: "Finds apps, files, browser tabs and clipboard items from Option-Space, and searches text inside images and PDFs."
category: "Productivity"
tags: ["launcher", "search", "keyboard-shortcuts", "ocr", "clipboard"]
alternativeTo:
  - alfred
  - raycast
  - spotlight
repository: "https://github.com/cavaldos/Lumio"
website: "https://github.com/cavaldos/Lumio"
license: "GPL-3.0"
licenseUrl: "https://github.com/cavaldos/Lumio/blob/main/LICENSE"
download: "https://github.com/cavaldos/Lumio/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "cavaldos/tap/lumio"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/cavaldos/Lumio"
  - "https://github.com/cavaldos/Lumio/blob/main/LICENSE"
  - "https://github.com/cavaldos/Lumio/releases/tag/v0.0.12"
  - "https://github.com/cavaldos/homebrew-tap"
  - "https://github.com/kunkka19xx/look"
  - "https://www.alfredapp.com"
  - "https://www.raycast.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/cavaldos/Lumio/releases/download/v0.0.12/Lumio.dmg
    credit: Lumio contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Lumio opens a search bar when you press Option-Space. Type part of a name and it lists matching apps, files, open browser tabs and windows, bookmarks and history; Return opens the top result. Its own fuzzy index works together with Spotlight, which adds results from iCloud Drive and indexed external drives.

Tags narrow a search. Type `pdf`, `downloads` or a folder path and press Tab, and the tags can be stacked. Other tags send the query to YouTube, Google or GitHub. A colon starts commands such as emptying the Trash, a `>` prefix runs a terminal command, and plain sums and unit or currency conversions are worked out in place.

- The OCR tab finds images and scanned PDFs by the words inside them, in a separate process that starts only when you open the tab.
- Clipboard history keeps past clips for searching and pasting.
- Selecting a word in any app before pressing Option-Space opens its dictionary entry.
- Translation runs on the Mac through Apple's Translation framework.

Lumio is a fork of Look, an open-source launcher, and adds the OCR, dictionary and tag search. Alfred and Raycast are the closed-source launchers it compares itself with; both have extension systems and window management, which Lumio does not offer.

Lumio needs macOS 15 or later on Apple silicon. Releases are ad-hoc signed and not notarized, so Gatekeeper blocks the first launch until you allow it or clear the quarantine flag. Accessibility, Automation and Full Disk Access are asked for only by the features that need them.

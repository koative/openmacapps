---
name: "Dantrolene"
summary: "Keeps a Mac from locking while it is on a chosen home Wi-Fi network, while still dimming the display when idle."
category: "Utilities"
tags:
  - menu-bar
  - wi-fi
  - screen-lock
  - display
repository: https://github.com/kageroumado/dantrolene
website: https://kagerou.glass/dantrolene/
license: "MIT"
licenseUrl: https://github.com/kageroumado/dantrolene/blob/main/LICENSE
download: https://github.com/kageroumado/dantrolene/releases
macos: "26"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/kageroumado/dantrolene
  - https://github.com/kageroumado/dantrolene/blob/main/LICENSE
  - https://github.com/kageroumado/dantrolene/releases
  - https://apps.apple.com/app/id6790834557
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/kageroumado/dantrolene/main/.github/dantrolene-icon.png
    credit: "kageroumado"
    license: "MIT; upstream project asset, trademarks retained"
---

When your Mac connects to a Wi-Fi network you mark as home, Dantrolene keeps it from locking while still dimming the display during inactivity. Leaving that network restores normal locking. You select the home network from the menu bar house icon, or switch between Always On and Off modes. It can also launch at login.

The main limit is that Dantrolene matches the Wi-Fi name without authenticating it. Another network copying that name will also keep your Mac unlocked. It needs macOS 26 or later and Location Services permission to read the network name.

Two editions exist with different dimming behavior. The GitHub release adjusts the real display and keyboard backlight and supports closed-lid holds through Adrafinil. It is signed with a Developer ID, notarized by Apple, and available through Homebrew from the developer's tap. The sandboxed Mac App Store edition draws black overlay windows instead, so the panel stays lit.

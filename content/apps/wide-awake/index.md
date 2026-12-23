---
name: "Wide Awake"
summary: "Keeps the Mac awake for a set time, while an app or command runs, or with the lid closed, then lets it sleep."
category: "Utilities"
tags:
  - "keep-awake"
  - "menu-bar"
  - "sleep"
  - "automation"
  - "power"
alternativeTo:
  - "amphetamine"
repository: "https://github.com/onlyoneaman/wideawake"
website: "https://builders.tinkererslabs.com/wideawake/"
license: "MIT"
licenseUrl: "https://github.com/onlyoneaman/wideawake/blob/main/LICENSE"
download: "https://github.com/onlyoneaman/wideawake/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: true
homebrew: "onlyoneaman/tap/wideawake"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/onlyoneaman/wideawake"
  - "https://builders.tinkererslabs.com/wideawake/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/onlyoneaman/wideawake/releases/download/v1.2.0/WideAwake.dmg
    credit: onlyoneaman
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Wide Awake stops your Mac from sleeping for as long as you say. A session can last from 15 minutes to 8 hours, run until a certain time, or stay on until you end it. It can also follow something else: an open app, a download that is still growing, or a command in Terminal.

Several sessions can run together, and the menu shows the time left for each. Triggers start one automatically when the Mac is plugged in, when a display or a named drive is connected, or on a schedule. When a session ends, the Mac can go to sleep, lock or shut down.

- Every session stops when the battery falls to a level you pick, 10% by default.
- With the lid closed, the Mac locks at once, and the session pauses if it gets hot.
- A window lists every app that is keeping the Mac awake at the moment.
- The `wideawake` command, Shortcuts, links and an MCP server all control it.

Amphetamine offers a similar set of sessions and triggers. The difference is Terminal: Wide Awake can wrap a command, stay awake while it runs and then let go.

Closed-lid mode needs a helper that runs as root and changes a system power setting, which macOS asks you to approve. If the app crashes, the helper turns normal sleep back on. The battery app AlDente can end this mode early, and Wide Awake warns when it is running.

The download is universal and notarized, for macOS 14 or later. A version for the Mac App Store is in review and will not have the closed-lid mode.

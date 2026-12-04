---
name: "GatekeeperWatch"
summary: "Inspects Gatekeeper notarization, Developer ID signing, quarantine flags and CPU slices on Mac apps and installers."
category: "Privacy & security"
tags:
  - security
  - gatekeeper
  - code-signing
  - menu-bar
  - cli
repository: "https://github.com/nyyhao/gatekeeper-watch"
website: "https://macappindex.com/gatekeeper-watch"
license: "MIT"
licenseUrl: "https://github.com/nyyhao/gatekeeper-watch/blob/main/LICENSE"
download: "https://github.com/nyyhao/gatekeeper-watch/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
icon: "./assets/icon.png"
sources:
  - "https://github.com/nyyhao/gatekeeper-watch"
  - "https://github.com/nyyhao/gatekeeper-watch/blob/main/LICENSE"
  - "https://github.com/nyyhao/gatekeeper-watch/releases/tag/v1.0.0"
  - "https://macappindex.com/gatekeeper-watch"
assets:
  - path: ./assets/icon.png
    source: https://github.com/nyyhao/gatekeeper-watch/blob/main/assets/icon-512.png
    credit: Mac App Index
    license: MIT; upstream app icon, trademarks retained
---

GatekeeperWatch sits in the menu bar and monitors your Downloads folder for new `.app`, `.dmg` and `.pkg` files. When a download arrives, it inspects the bundle in the background. A compact toast then appears below the MacBook notch with the Gatekeeper verdict, signing authority, quarantine status and CPU architectures.

For any installed app or archive, a drag-and-drop inspector window parses signing metadata alongside the raw output from macOS system tools:

- `/usr/sbin/spctl --assess -vv` for Gatekeeper assessment and notarization status;
- `/usr/bin/codesign -dv --verbose=4` for bundle identifier, Team ID and certificate chain;
- `/usr/bin/xattr -p com.apple.quarantine` for download quarantine flags;
- `/usr/bin/lipo -archs` for Apple silicon and Intel binary slices.

The release also includes a standalone command-line tool, `mai-gatekeeper-check`. It prints the same checks in plain text or structured JSON via `--json` for scripts and CI checks. The developer says inspections run locally with no telemetry and no network requests. Each result has a lookup button that opens a search for the app on Mac App Index, the developer's own app directory, in your browser.

GatekeeperWatch requires macOS 13 Ventura or later and ships as a universal build for Apple silicon and Intel. Release v1.0.0 is ad-hoc signed and not notarized. On first launch, right-click the app and choose Open, or build from source with Swift.

---
name: "MacAssistant"
summary: "Cleans up a Mac, repairs quarantined apps, creates isolated app clones, and handles IPA and binary workflows."
category: "Utilities"
tags:
  - cleanup
  - sideloading
  - native
repository: "https://github.com/iosrxwy/MacAssistant"
website: "https://github.com/iosrxwy/MacAssistant"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/iosrxwy/MacAssistant/blob/master/LICENSE"
download: "https://github.com/iosrxwy/MacAssistant/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/iosrxwy/MacAssistant"
  - "https://github.com/iosrxwy/MacAssistant/blob/master/LICENSE"
  - "https://github.com/iosrxwy/MacAssistant/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/iosrxwy/MacAssistant/master/Resources/AppIcon.png"
    credit: "MacAssistant contributors"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
---

When a downloaded app fails to open because macOS flags it as damaged, you can drop it into MacAssistant to clear its quarantine flag without touching app data. Everything sits in one sidebar alongside cleanup, battery, menu bar, and binary tools, with a ⌘K command palette.

Every destructive action previews changes first. System apps and the running copy stay protected, Disk Space runs a read-only scan, and files move to the Trash only after you confirm.

- System care: clean caches, DeviceSupport, project builds, and Docker inside your home folder, group memory by app, and cap charging at 60% to 90%.
- App management: uninstall apps with Library data to the Trash, create isolated clones with separate proxies, and set default apps per extension.
- Everyday utilities: organize menu bar icons, add Finder context actions, and check AI quota levels from the menu bar or Dock.
- Developer tools: inspect entitlements, headers, and binary diffs, rebuild DEB packages, inject dylibs into local Mac apps, and sign IPAs. FairPlay dumping is not supported.

The universal build runs on Apple silicon and Intel Macs with macOS 13 or later. Because it is ad-hoc signed and not notarized, macOS blocks the first launch until you allow it in System Settings > Privacy & Security > Open Anyway. The README warns against turning Gatekeeper off. The developer says there is no telemetry.

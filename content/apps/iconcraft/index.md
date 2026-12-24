---
name: "IconCraft"
summary: "Replaces the name and icon a Mac app shows, with backups and optional full rename or running-icon modes."
category: "Design"
tags:
  - icons
  - customization
  - dock
  - finder
repository: "https://github.com/gshipman223/IconCraft"
website: "https://iconcraft.co"
license: "MIT"
licenseUrl: "https://github.com/gshipman223/IconCraft/blob/main/LICENSE"
download: "https://github.com/gshipman223/IconCraft/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/gshipman223/IconCraft"
  - "https://github.com/gshipman223/IconCraft/blob/main/LICENSE"
  - "https://github.com/gshipman223/IconCraft/releases"
  - "https://iconcraft.co"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/gshipman223/IconCraft/main/assets/icon.icns"
    credit: "Gavin Shipman and IconCraft contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Swap the name and icon of an installed Mac app so a replacement looks like the tool you already know, or apply your own PNG or ICNS artwork. IconCraft searches publisher sites, CDNs, the App Store, saved originals, and installed apps for verified artwork. A Default apps tab also changes handlers for links, PDFs, email, code, and media through LaunchServices.

Before editing anything, IconCraft backs up original metadata, verifies the bundle ID and signature, and rolls back failures. Its default Icon only mode keeps the `.app` path, bundle ID, and signature intact, showing your custom name only inside IconCraft. An optional background helper reapplies Finder icons after updates.

Optional Full rename changes the `.app` folder for Finder, Dock, and Launchpad, though some launchers may then install a duplicate. Optional Full icon changes the running Dock tile, and a separate option changes document icons, but Full icon permanently removes the publisher's Developer ID signature. Pause for updates temporarily restores original names and icons, though not the publisher signature.

IconCraft requires macOS 13 or later on Apple silicon or Intel and ships signed and notarized. First-run setup tests App Management permission without asking for Full Disk Access, Accessibility, or Screen Recording. There are no accounts or telemetry. The developer says nothing leaves your Mac except publisher icon lookups, plus a GitHub update check that never self-updates.

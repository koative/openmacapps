---
name: "TrueTone Manager"
summary: "Sets macOS True Tone on or off per app, applying the rule when that app comes to the front."
category: "Utilities"
tags:
  - display
  - color
  - automation
  - menu-bar
repository: "https://github.com/martinrusetski/true-tone-manager"
website: "https://github.com/martinrusetski/true-tone-manager"
license: "MIT"
licenseUrl: "https://github.com/martinrusetski/true-tone-manager/blob/main/LICENSE"
download: "https://github.com/martinrusetski/true-tone-manager/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/martinrusetski/true-tone-manager"
  - "https://github.com/martinrusetski/true-tone-manager/blob/main/LICENSE"
  - "https://github.com/martinrusetski/true-tone-manager/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/martinrusetski/true-tone-manager/releases/download/v0.5.3/TrueToneManager-v0.5.3.dmg"
    credit: "Martin Rusetski"
    license: "MIT; upstream app icon, trademarks retained"
---

When you switch from a design app to a browser, TrueTone Manager turns macOS True Tone on or off to match the active app. You assign each app Always On, Always Off, or Use Default. On first launch, it saves your current system setting as the default for unlisted apps and restores it when you leave a ruled app.

True Tone stays system-wide, so rules apply to every capable display at once rather than one screen. The app toggles it through Apple's private CBTrueToneClient interface in CoreBrightness. When no capable display is active, such as a closed-lid laptop on an external monitor, the menu displays Unavailable and defers changes until one returns.

Settings opens when the app launches, and you can also open it with Command-Comma from the menu bar icon menu. There you can edit rules, add apps that are not running, turn on launch at login, or hide the icon. Rules are stored in ~/Library/Application Support/TrueToneManager/preferences.json, and login launches stay silent.

You need an Apple silicon Mac running macOS 13 or later. The DMG is ad-hoc signed and not notarized, so macOS may block the first launch. Allow it in System Settings under Privacy & Security, clear quarantine with xattr, or install through Homebrew.

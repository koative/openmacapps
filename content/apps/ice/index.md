---
name: "Ice"
summary: "Hides, reveals and rearranges menu bar items, with a separate bar for items that would sit behind the notch."
category: "Utilities"
tags: ["menu-bar", "organization", "native"]
alternativeTo: ["bartender"]
repository: "https://github.com/jordanbaird/Ice"
website: "https://icemenubar.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/jordanbaird/Ice/blob/main/LICENSE"
download: "https://github.com/jordanbaird/Ice/releases"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "jordanbaird-ice"
featured: true
added: "2026-10-17"
verified: "2026-11-08"
sources: ["https://github.com/jordanbaird/Ice", "https://github.com/jordanbaird/Ice/blob/main/LICENSE", "https://icemenubar.app", "https://github.com/jordanbaird/Ice/blob/main/README.md", "https://github.com/jordanbaird/Ice/releases/tag/0.11.12", "https://github.com/jordanbaird/Ice/releases/tag/0.11.13-dev.2"]
icon: "./assets/icon.png"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Ice settings on Menu Bar Layout, with menu bar items sorted into visible and hidden sections."
    source: "https://github.com/user-attachments/assets/095442ba-f2d0-4bb4-9632-91e26ef8d45b"
    credit: "Ice contributors"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/jordanbaird/Ice/main/Ice/Assets.xcassets/AppIcon.appiconset/icon_256x256.png", "credit": "Ice contributors", "license": "GPL-3.0; upstream project asset, trademarks retained"}, {"path": "./assets/screenshot.webp", "source": "https://github.com/user-attachments/assets/095442ba-f2d0-4bb4-9632-91e26ef8d45b", "credit": "Ice contributors", "license": "GPL-3.0 (repository license); upstream README screenshot, trademarks retained"}]
---

Ice hides menu bar items you do not need all the time and shows them again when you ask. Items go into a visible section, a hidden section or an always-hidden section, and you arrange them with drag and drop. Hover over the menu bar, click an empty part of it, scroll or swipe on it, or press a hotkey to bring hidden items back. They can also hide again on their own.

On a MacBook with a notch, the Ice Bar shows hidden items in a separate strip below the menu bar. They no longer disappear behind the notch. Other features include:

- a search panel for finding a menu bar item;
- hiding an app's menus when they would overlap visible items;
- a solid or gradient tint, shadow, border, and rounded or split shape for the bar itself;
- adjustable spacing between items, marked as beta.

Bartender also hides and rearranges menu bar items. Ice costs nothing, and the developer takes donations. Layout profiles, item groups and items that appear under trigger conditions are planned, according to the developer, but not built yet.

Ice needs macOS 14 Sonoma or later because it depends on system APIs added in that version. A universal zip covers Apple silicon and Intel; it is Developer ID-signed, notarized, and the app can update itself. The last stable release came out in October 2024. Builds that fix problems on macOS 26 Tahoe have so far appeared only as pre-releases, the newest in September 2025.

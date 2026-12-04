---
name: "Tendedero"
summary: "Hangs each new screenshot, and optionally copied text, links and images, on a line that drops down from the menu bar."
category: "Productivity"
tags: ["screenshots", "clipboard", "menu-bar", "ocr", "offline"]
repository: "https://github.com/alejandrobujan/tendedero"
website: "https://tendedero.app"
license: "MIT"
licenseUrl: "https://github.com/alejandrobujan/tendedero/blob/main/LICENSE"
download: "https://github.com/alejandrobujan/tendedero/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "tendedero"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/alejandrobujan/tendedero"
  - "https://github.com/alejandrobujan/tendedero/blob/main/LICENSE"
  - "https://github.com/alejandrobujan/tendedero/releases/tag/v2.1.1"
  - "https://tendedero.app"
  - "https://formulae.brew.sh/cask/tendedero"
assets:
  - path: ./assets/icon.png
    source: https://github.com/alejandrobujan/tendedero/releases/download/v2.1.1/Tendedero-2.1.1.dmg
    credit: Alejandro Buján
    license: Tendedero name and icon reserved by Alejandro Buján; not covered by the MIT code license
icon: ./assets/icon.png
---

Tendedero catches the screenshots you take and hangs them on a line along the top of the screen instead of leaving them on the Desktop. Rest the pointer in the middle of the menu bar and the line slides down. Move away and it tucks itself out of sight again.

On first launch it offers to take over the screenshot settings: it turns off the floating thumbnail and saves captures to its own folder, then puts your old settings back when you quit. Each item on the line answers to a gesture. Click to copy it, press and hold to open it in Markup, drag it into an app to send a copy, or drag it into a folder to keep it there. Screen recordings hang too, and a long press trims them.

Copied text, links and images can join the line as well, each switched on separately. Text becomes a small note that keeps Markdown formatting. Nothing is kept from password fields or from items a password manager marks as private.

Press Control-Option-F to search. Words inside screenshots are read on the Mac as they arrive, so a search finds them alongside notes and links. The app has no account and makes no network connections.

Tendedero needs macOS 14 or later and ships as a Universal build for Apple silicon and Intel, signed with a Developer ID and notarized. Its interface comes in 15 languages, including English, Spanish, French, Japanese, Korean and Simplified Chinese. The code is MIT licensed, but the name and icon are reserved, so forks have to rename.

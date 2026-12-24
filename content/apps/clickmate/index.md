---
name: "ClickMate"
summary: "Adds a ClickMate submenu to Finder's right-click menu for file templates, copy path, compression and archive editing."
category: "Utilities"
tags:
  - finder
  - files
  - context-menu
repository: "https://github.com/Funnyrz/ClickMate"
website: "https://github.com/Funnyrz/ClickMate"
license: "MIT"
licenseUrl: "https://github.com/Funnyrz/ClickMate/blob/main/LICENSE"
download: "https://github.com/Funnyrz/ClickMate/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Funnyrz/ClickMate"
  - "https://github.com/Funnyrz/ClickMate/blob/main/LICENSE"
  - "https://github.com/Funnyrz/ClickMate/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Funnyrz/ClickMate/main/ClickMate/Assets.xcassets/AppIcon.appiconset/icon_1024.png"
    credit: "ClickMate contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Right-click a file or blank space in Finder to create files from templates, copy formatted paths, or open that folder in your editor. ClickMate also adds timestamped duplicates, Finder aliases, recursive ZIP compression, and a UTF-8 text editor for ZIP and JAR entries. Changing a signed JAR invalidates its signature. The editor does not handle binary content.

Optional global shortcuts run through a background service after you quit the main app, and Command-X and Command-V move Finder files when focus sits outside a text field. Control-Command-S captures a region, the current display, or a scrolling view, with basic annotations and PNG export.

- Finder actions need the extension turned on in System Settings plus authorization for each folder you monitor.
- Finder Cut requires Accessibility permission, while screenshots need Screen Recording permission for the background service.
- Using Finder actions alone skips Screen Recording permission, and notifications stay optional.
- Templates store literal text without variables or scripts, and task history clears when the session ends.

ClickMate needs macOS 14 or later on Apple silicon or Intel Macs. The release DMG is unsigned with local ad-hoc signing, so run `xattr -dr com.apple.quarantine /Applications/ClickMate.app` before opening it. Unsigned builds run the shortcut service for the current session only, so reopen ClickMate after restarting. Exported JSON settings include your paths and template text.

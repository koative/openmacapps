---
name: "Quick Symlink"
summary: "Adds Finder right-click actions that create symbolic and hard links, with a companion app that enables the extensions."
category: "Utilities"
tags:
  - finder
  - file-manager
  - symlinks
  - context-menu
repository: "https://github.com/ololx/quick-symlink"
website: "https://github.com/ololx/quick-symlink"
license: "MIT"
licenseUrl: "https://github.com/ololx/quick-symlink/blob/main/LICENSE"
download: "https://github.com/ololx/quick-symlink/releases/latest"
macos: "10.10"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: "unmaintained"
maintenanceNote: "No release or commit since June 2024, as of 2026-11-06."
icon: "./assets/icon.png"
sources:
  - "https://github.com/ololx/quick-symlink"
  - "https://github.com/ololx/quick-symlink/blob/main/LICENSE"
  - "https://github.com/ololx/quick-symlink/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/ololx/quick-symlink/main/quick-symlink/Assets.xcassets/AppIcon.appiconset/quick-symlink-app-icon-1024.png"
    credit: "Alexander A. Kropotin"
    license: "MIT; upstream app icon, trademarks retained"
---

Right-click a file or folder in Finder to create symbolic or hard links without opening Terminal. Quick Symlink adds those actions to the context menu and remasters the earlier `create-symlink` project.

The app bundles two Finder extensions: one for symlink actions and one for hard links. After launching the app, enable both in Extensions settings, or register and remove them using `pluginkit` from the command line. A checkbox in the app window switches between relative and absolute paths for symlinks, with relative paths turned on by default.

- Create symbolic links next to the selected files or folders in the current directory.
- Copy a path from one location and paste a symbolic link into another folder.
- Move selected items to a destination folder and leave symbolic links in their place.
- Create hard links in the current directory, or copy a path and paste them elsewhere.

The README specifies OS X 10.10 or later, and the project uses the MIT license. The latest release arrived in June 2024, while the repository's last push was in April 2025. macOS blocks the first launch because the app is not notarized; you can allow it in System Settings.

---
name: "FolderForge"
summary: "Designs custom Finder folder icons with colors, symbols, emoji, or images and applies them by rule."
category: "Utilities"
tags:
  - finder
  - icons
  - customization
  - folders
repository: https://github.com/KeplSiv/FolderForge
website: https://folder-forge.vercel.app/
license: "MIT"
licenseUrl: https://github.com/KeplSiv/FolderForge/blob/main/LICENSE
download: https://github.com/KeplSiv/FolderForge/releases
macos: "14"
notarized: true
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/KeplSiv/FolderForge
  - https://github.com/KeplSiv/FolderForge/blob/main/LICENSE
  - https://github.com/KeplSiv/FolderForge/releases
  - https://apps.apple.com/app/folderforge/id6799417746
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/KeplSiv/FolderForge/main/screenshots/app-logo.png
    credit: "KeplSiv (FolderForge)"
    license: "MIT; upstream app icon, trademarks retained"
---

Replace plain Finder folder icons with layered color fills, gradients, images, SF Symbols, emoji, text, or other app icons. You can also import full ICNS files, save custom designs under My Styles, and undo the last batch if you change your mind.

After you turn on the Finder Services actions in System Settings, right-click any folder to pick a style visually or restore its original icon. The editor warns you when an overlay may be hard to read at small Finder sizes, and a Refresh Finder option clears stale icon caches.

- Smart Style rules match folders by name, path, marker files, or file types and preview every change before applying it.
- Workspace themes let you pick built-in Coolors palettes, paste a Coolors URL, or save current folder looks for quick switching.
- Export Complete Setup saves your styles, themes, saved looks, rules, workspace assignments, and original icon backups to a local JSON file; import previews matching folders for reapplying them.
- The app binary doubles as a CLI supporting `--apply`, `--recursive`, `--exclude`, `--dry-run`, and `--reset`.

FolderForge requires macOS 14 or later and ships on the Mac App Store and as a notarized DMG. Smart Style scans default to one level deep and stop at 2,000 folders; theme scans skip symlinked folders. It runs locally with no accounts, analytics, telemetry, or network features, and only requests Finder Automation when importing your current Finder selection.

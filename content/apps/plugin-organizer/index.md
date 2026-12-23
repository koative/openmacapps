---
name: "Plugin Organizer"
summary: "Sorts FL Studio's plugin list into folders by category and maker, and shows which songs use each plugin."
category: "Media"
tags:
  - "music"
  - "audio"
  - "plugins"
  - "organization"
  - "storage"
repository: "https://github.com/Retromadee/plugin-organizer"
website: "https://github.com/Retromadee/plugin-organizer"
license: "MIT"
licenseUrl: "https://github.com/Retromadee/plugin-organizer/blob/main/LICENSE"
download: "https://github.com/Retromadee/plugin-organizer/releases/latest"
freeDownload: true
macos: "13"
arch: "both"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Retromadee/plugin-organizer"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Retromadee/plugin-organizer/releases/download/v1.3.2/Plugin-Organizer.dmg
    credit: Retromade
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Plugin Organizer tidies the plugin list in FL Studio. It looks at the effects and instruments FL Studio has found and proposes folders such as `By Category/Reverb` and `By Manufacturer/FabFilter`. You check the proposal, correct it by dragging plugins to another category, and then apply it. Folders you made yourself stay as they are.

The second use is finding out what you can do without. The app reads your FL Studio, Pro Tools, Logic and Ableton projects and lists the songs each plugin appears in, along with the last time it was used. Next to that is the disk space it takes. Projects are only read, never changed.

- Remove from lists takes a plugin out of FL Studio's browser and leaves it installed.
- Uninstall moves the plugin's own files to the Trash, so you can put them back.
- Plugins that share files with others, such as those from Waves, cannot be uninstalled here.

A plugin you have just installed has to be found by FL Studio first. Run its plugin scan, then open Plugin Organizer again. The sorting is only for FL Studio, while the other programs are used to see where plugins appear.

It runs on Apple silicon and Intel Macs with macOS 13 or later. The app is ad-hoc signed and not notarized. macOS blocks the first launch, and you allow it with Open Anyway in Privacy & Security. New versions install with one click from inside the app. The project is independent of Image-Line and Avid.

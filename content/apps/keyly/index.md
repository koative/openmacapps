---
name: "Keyly"
summary: "Shows every keyboard shortcut of the frontmost app when you double-tap Caps Lock, read live from its menus and searchable."
category: "Productivity"
tags:
  - keyboard-shortcuts
  - keyboard
  - menu-bar
  - accessibility
repository: "https://github.com/hoaiphongdev/keyly"
website: "https://keyly-docs.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/hoaiphongdev/keyly/blob/main/LICENSE"
download: "https://github.com/hoaiphongdev/keyly/releases/latest"
macos: "12"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "hoaiphongdev/keyly/keyly"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/hoaiphongdev/keyly"
  - "https://github.com/hoaiphongdev/keyly/blob/main/LICENSE"
  - "https://github.com/hoaiphongdev/keyly/releases/tag/keyly-1.10.1"
  - "https://github.com/hoaiphongdev/homebrew-keyly/blob/main/Casks/keyly.rb"
  - "https://keyly-docs.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hoaiphongdev/keyly/releases/download/keyly-1.10.1/Keyly.dmg
    credit: Keyly contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Keyly answers the question of which key does what in the app you are using. Double-tap Caps Lock and a window lists every shortcut from that app's menu bar, grouped by menu and laid out in as many columns as the screen allows. Start typing to filter by action, menu or key, and press Escape to close it.

The shortcuts come from the menus themselves through the Accessibility API, so they match the version of the app you have. Some apps keep most shortcuts out of their menus, such as editors, design tools and terminals. For those you add your own sheets.

- Plain-text `.keyly` files in a config folder add shortcuts, groups and sections, and changes load when you save.
- A global sheet holds system-wide shortcuts that show in every app.
- Community templates cover 31 apps, among them Photoshop, Figma, VS Code, Obsidian and iTerm2.
- The trigger can be any key combination, held or tapped.

The README names CheatSheet and KeyCue as the apps Keyly is meant to replace.

Keyly needs macOS 12 or later and an Apple silicon Mac. Version 1.10.1 is not notarized, so a DMG download needs approval on first launch. The developer's Homebrew tap and install script are the other routes, and Sparkle updates keep the Accessibility permission in place.

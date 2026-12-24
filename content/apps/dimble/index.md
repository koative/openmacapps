---
name: Dimble
summary: Tidies the macOS 27 menu bar by tucking rarely used icons behind a chevron until you hover or click.
category: Utilities
tags:
  - menu-bar
  - customization
alternativeTo:
  - bartender
repository: https://github.com/fif7y/dimble
website: https://dimble.fif7y.com
license: GPL-3.0
licenseUrl: https://github.com/fif7y/dimble/blob/main/LICENSE
download: https://github.com/fif7y/dimble/releases
macos: "27"
homebrew: "dimble"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/fif7y/dimble
  - https://github.com/fif7y/dimble/blob/main/LICENSE
  - https://github.com/fif7y/dimble/releases
  - https://dimble.fif7y.com
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/fif7y/dimble/main/Pelmet/Assets.xcassets/AppIcon.appiconset/icon_256.png
    credit: Gabriel Faucon
    license: GPL-3.0 repository asset; Dimble name and logo retained by the author
---

When a crowded menu bar pushes app icons out of reach, Dimble tucks the extras away and reveals them on hover, click, or shortcut. You sort items into three groups: Visible, Hidden, and Always Hidden. A layout editor previews your bar so you can drag icons around and apply changes in one pass. You can also Command-drag icons across the chevron directly in the menu bar.

Dimble targets macOS 27 and drives its built-in hiding mechanism so macOS itself reflows the bar. It keeps Live Activity pills next to the chevron while other icons stay hidden, and can display hidden items in a searchable tile panel below the bar. Compared with Bartender, Dimble is free and open source under GPL-3.0.

- Searching with Option-Command-K opens any icon's real menu by name or short alias, even while hidden.
- Reveal and auto-rehide delays are configurable, alongside shortcuts and optional middle-click triggers.
- Shortcuts actions and `dimble://` links let scripts toggle visibility, search, or move icons.
- Per-display rules let one screen stay expanded while another collapses. Icon spacing is adjustable, and separator dividers can be added.

Dimble requires macOS 27 and Accessibility access, which macOS 27.3 lists under System & App Protection Override. Screen Recording is optional for custom animations and Live Activities. Because hiding relies on Apple's private MenuBarClientCore framework, a future macOS update could break it. It is not sandboxed, and the developer says the only network connection is checking EdDSA-signed Sparkle updates.

---
name: "Grids"
summary: "Draws halves, quarters, thirds, the golden ratio and an 8-pt grid over the screen, always or while you drag."
category: "Design"
tags:
  - "grid"
  - "overlay"
  - "composition"
  - "design-tools"
  - "window-placement"
repository: "https://github.com/geragarazagh/grids"
website: "https://geragaraza.com/apps/grids/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/grids/blob/main/LICENSE"
download: "https://github.com/geragarazagh/grids/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/grids"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/grids"
  - "https://github.com/geragarazagh/grids/releases/tag/v1.7"
  - "https://geragaraza.com/apps/grids/"
  - "https://github.com/geragarazagh/grids/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/grids/blob/main/skills/grids/SKILL.md"
  - "https://github.com/geragarazagh/grids/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/grids/blob/main/docs/icon.png", "credit": "Grids contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Grids lays guide lines over the whole screen so you can place windows and panels by proportion. Its small window offers halves and quarters, the golden ratio, thirds and an 8-point grid. You can show one of them or all at once. Clicks go straight through to whatever is underneath.

The grid can stay up all the time or appear only while you drag something. For the second mode you hold a set of keys, Control and Shift to begin with, once the drag has started. Any other combination works too, even a single letter, and no permission is needed for it.

- Every line is one device pixel wide with a dark pixel beside it, so it reads on light and dark backgrounds.
- Each division has its own color. Halves are red, quarters orange, the golden ratio yellow, thirds green and the fine grid blue.
- Each connected display gets its own grid.

Grids only draws. It does not snap or resize windows, and it has no custom columns or margins. Closing its window leaves it working with nothing in the Dock or the menu bar; open the app again to bring the window back.

The `grids-cli` tool switches grids from Terminal and prints the exact coordinates of every line for a screen or canvas of any size.

Version 1.7 needs an Apple silicon Mac with macOS 13 or later, and the build is signed and notarized.

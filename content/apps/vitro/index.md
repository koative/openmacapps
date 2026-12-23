---
name: "Vitro"
summary: "Edits Icon Composer documents for Liquid Glass app icons and compares the glass of different OS releases on one canvas."
category: "Design"
tags:
  - "icons"
  - "vector"
  - "xcode"
  - "previews"
  - "simulators"
repository: "https://github.com/jhao941/Vitro"
website: "https://github.com/jhao941/Vitro"
license: "MIT"
licenseUrl: "https://github.com/jhao941/Vitro/blob/main/LICENSE"
download: "https://github.com/jhao941/Vitro/releases/latest"
freeDownload: true
macos: "27"
arch: "apple-silicon"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/jhao941/Vitro"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jhao941/Vitro/releases/download/v0.2.3/Vitro-0.2.3.dmg
    credit: Hao
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Vitro opens and saves the `.icon` documents that Apple's Icon Composer makes, and draws them with the renderer macOS uses for app icons. You arrange layers and groups, set the Liquid Glass for each of the six appearances, and see iOS, macOS and watchOS versions as you work.

It goes further than Icon Composer in a few places. Layers can be rotated, flipped and stretched. Shapes, text and multicolor gradients can be added on the canvas, and SVG files can be split, recolored or merged. Effects that Icon Composer cannot draw, such as woven strokes and chromatic dispersion, are stored in the icon as images so they look the same in Xcode.

- Import the icon of any installed app as a layered document and pull the layers apart in 3D.
- Place the 26 and 27 icon glass side by side, or the system materials of an installed iOS simulator runtime.
- Export every appearance at every size, along with `.icns` files and an overview.
- Script the same work with the bundled `vitro` command, or let a coding agent use it through an included skill.

Vitro reads private parts of macOS and the iOS simulator, so a later system update can break it. `vitro doctor` tells you whether it still works. Comparing icons against Icon Composer needs Xcode 27, and iOS glass needs a simulator runtime.

The download is a notarized build for Apple silicon and requires macOS 27. Icons you open from other apps still belong to their owners.

---
name: "Compositor"
summary: "Open-source image editor for macOS in the Photoshop mould: layers, masks, non-destructive transforms and PSD import."
category: "Design"
tags:
  - image-editor
  - photography
  - drawing
alternativeTo:
  - photoshop
repository: "https://github.com/robbietilton/Compositor"
website: "https://robbietilton.com/compositor"
license: "MIT"
licenseUrl: "https://github.com/robbietilton/Compositor/blob/main/LICENSE"
download: "https://github.com/robbietilton/Compositor/releases"
macos: "26"
arch: apple-silicon
notarized: true
homebrew: "robbietilton-compositor"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/robbietilton/Compositor"
  - "https://github.com/robbietilton/Compositor/blob/main/LICENSE"
  - "https://github.com/robbietilton/Compositor/releases"
  - "https://robbietilton.com/compositor"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/robbietilton/Compositor/main/Compositor/Assets.xcassets/AppIcon.appiconset/app-icon-1024.png"
    credit: "Wonder Assembly LLC"
    license: "MIT; upstream app icon, trademarks retained"
---

Open a photo or a Photoshop file in Compositor and build up a composite in layers, then export the result. It is made for compositing and retouching, with shortcuts that follow Photoshop and can be remapped.

- Layer and clipping masks, folders, blend modes, adjustment layers and layer effects
- Marquee, lasso and magic selections, Select Subject and Content-Aware Fill
- Brushes with pen pressure, spot healing, clone stamp, warp and gradient tools
- A Camera Raw filter, blurs, lens effects and background removal

It imports RAW, HEIC, SVG, PDF and 8-bit RGB PSD or PSB files, but not CMYK. A conversion report lists changes before anything is applied. Exports include PNG, JPEG, WebP, PDF, animated GIF and, for documents with movie layers, MOV.

Unlike Photoshop, it is free and MIT licensed, so you can change its code in Xcode. AI apps that speak MCP can edit projects once you allow it in Settings. The Volumetric Light filter downloads a depth model the first time you open it.

Compositor requires macOS 26 or later on Apple silicon. The interface is English only, and one person maintains it. Releases are signed, notarized and update themselves.

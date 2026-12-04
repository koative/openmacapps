---
name: "VectorCraft"
summary: "Draws logos, icons and illustrations from editable paths, with Pathfinder, live blends and SVG, PDF and .ai import and export."
category: "Design"
tags:
  - vector
  - illustration
  - svg
  - drawing
  - cross-platform
  - mcp
alternativeTo: ["adobe-illustrator"]
repository: "https://github.com/storytold/vectorcraft"
website: "https://getartcraft.com/apps/vectorcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/vectorcraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/vectorcraft/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "vectorcraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/vectorcraft"
  - "https://github.com/storytold/vectorcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/vectorcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/vectorcraft/releases/tag/v0.25.2"
  - "https://getartcraft.com/apps/vectorcraft"
  - "https://www.adobe.com/products/illustrator.html"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/vectorcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.vectorcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

VectorCraft builds artwork out of paths. You place anchors with the Pen, bend them with Direct Selection, merge or cut shapes with Pathfinder and Shape Builder, then export SVG, PDF or PNG. The tools and panels follow Adobe Illustrator's, down to Smart Guides, Appearance and Swatches.

It was written from public documentation, without Adobe's code. What that gives you is file exchange: VectorCraft opens and writes PDF-compatible `.ai` files, and also reads old version 7 `.ai` files with their layers and type, EPS and PDF. Live effects survive a save to `.ai` only on simple paths and groups. Treat Illustrator round trips as unfinished.

- Path booleans calculated on the curves themselves rather than on flattened approximations
- Blends, Envelope Distort, gradient mesh and radial or grid repeats that stay editable
- A perspective grid and a 3D Revolve effect with vector shading
- Image Trace with twelve presets for turning bitmaps into paths
- Type with styles, threaded frames and right-to-left layout for Arabic and Hebrew
- Several artboards per document, with Export for Screens at multiple sizes

Affinity documents open as well, read only, and a warning lists anything that did not come across. Scripting and generative AI features are absent.

VectorCraft is alpha software. Version 0.25.2 ships as one universal download for Apple silicon and Intel Macs, requires macOS 11 or later and is notarized by Apple. The same engine runs from a command-line tool and an MCP server, so scripts and AI agents can draw and export with it.

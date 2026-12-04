---
name: "MaterialCraft"
summary: "Builds tileable procedural materials in a node graph, previews them in 2D and on a 3D model, and exports PBR texture maps."
category: "Design"
tags:
  - 3d
  - materials
  - pbr
  - procedural
  - node-editor
  - cross-platform
repository: "https://github.com/storytold/materialcraft"
website: "https://getartcraft.com/apps/materialcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/materialcraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/materialcraft/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "materialcraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/materialcraft"
  - "https://github.com/storytold/materialcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/materialcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/materialcraft/releases/tag/v0.4.1"
  - "https://getartcraft.com/apps/materialcraft"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/materialcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.materialcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MaterialCraft builds surface materials from a graph of nodes. You wire noises, patterns and math operations together, watch the result change in a 2D view and on a lit 3D model, then export base color, normal, roughness, metallic, height and ambient occlusion maps. Every pattern sits on a whole-number grid, so the textures tile without visible edges at any size from 16 pixels to 8K.

The package explorer, node library with previews and parameter panels follow Adobe Substance 3D Designer, rebuilt from public documentation. MaterialCraft also saves and opens Designer's `.sbs` package format. Compatibility is partial, though: an arbitrary `.sbs` file from Designer may not load or render the same way.

- Edits re-cook only the nodes downstream of a change, on every CPU core and away from the interface.
- Levels is edited over a histogram of its input.
- Packages save as `.sbs` with a resources folder, or as a single `.mcraft` file.
- Maps export as PNG, JPEG, TGA, BMP, WebP, EXR or HDR at 8, 16 or 32 bits, named by a pattern you set.

File > Send to TextureCraft passes a finished material to its sibling painting app. There, its exposed inputs stay live as sliders and colors while you paint it onto a mesh. A command-line tool renders previews, exports maps with graph inputs set from the command line, and runs an MCP server for AI agents.

MaterialCraft is early in development, at version 0.4.1, and its node set is still changing. It runs on macOS 11 or later as a universal app for Apple silicon and Intel, signed and notarized.

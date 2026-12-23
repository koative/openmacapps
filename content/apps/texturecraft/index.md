---
name: "TextureCraft"
summary: "Paints layered PBR materials onto 3D models, bakes mesh maps and exports texture sets for game engines and renderers."
category: "Design"
tags:
  - 3d
  - texturing
  - texture-painting
  - pbr
  - game-development
  - cross-platform
alternativeTo:
  - substance-painter
repository: "https://github.com/storytold/texturecraft"
website: "https://getartcraft.com/apps/texturecraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/texturecraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/texturecraft/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "texturecraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/texturecraft"
  - "https://github.com/storytold/texturecraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/texturecraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/texturecraft/releases/tag/v0.6.1"
  - "https://getartcraft.com/apps/texturecraft"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/texturecraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.texturecraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

TextureCraft paints materials straight onto a 3D model. You open a mesh, pick a material from the shelf and brush its color, roughness, metalness and height onto the surface in one stroke. Layers and masks keep each pass separate, and the finished maps export for a game engine or renderer.

Texture artists coming from Adobe Substance 3D Painter will recognise the texture sets, the layer stack with per-channel blending, smart materials and the paired 3D and 2D views. They were rebuilt from public documentation, without Adobe's code or bundled content, and projects are saved in the app's own `.tcraft` format.

- Brush stamps sit on the 3D surface, so a stroke carries across UV seams and stays off faces hidden from the camera.
- Mesh maps bake on the GPU and feed the generators inside masks and smart materials.
- Meshes come in as glTF, FBX, COLLADA, USD, Alembic, OBJ, PLY or STL, and UVs are generated for a mesh that has none.
- Textures go out as PNG, TGA, TIFF, EXR and other formats at 8, 16 or 32 bits, with UDIM tiles.
- Rendering mode path traces the textured model for a presentation shot.

Materials built as node graphs in its sibling app, MaterialCraft, land on the shelf with their inputs still adjustable, and they re-cook against the baked maps of the mesh you are painting. Each menu item and tool is also a command for scripts and AI agents.

TextureCraft is early in development, at version 0.6.1. Pen pressure and tilt from a drawing tablet do not reach it on macOS yet, which limits painting by hand. The universal build runs on Apple silicon and Intel Macs with macOS 11 or later, and it is signed and notarized.

---
name: "Material Maker"
summary: "Builds procedural PBR materials from connected nodes, paints them onto 3D models and exports textures for game engines."
category: "Design"
tags:
  - 3d
  - texturing
  - texture-painting
  - pbr
  - procedural
  - node-editor
  - game-development
  - cross-platform
alternativeTo:
  - substance-painter
repository: "https://github.com/RodZill4/material-maker"
website: "https://rodzilla.itch.io/material-maker"
license: "MIT"
licenseUrl: "https://github.com/RodZill4/material-maker/blob/master/LICENSE.md"
download: "https://github.com/RodZill4/material-maker/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "material-maker"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/RodZill4/material-maker"
  - "https://github.com/RodZill4/material-maker/blob/master/LICENSE.md"
  - "https://github.com/RodZill4/material-maker/releases/tag/1.8"
  - "https://rodzilla.itch.io/material-maker"
  - "https://rodzill4.github.io/material-maker/doc/"
  - "https://www.adobe.com/products/substance3d/apps/painter.html"
assets:
  - path: ./assets/icon.png
    source: https://github.com/RodZill4/material-maker/releases/download/1.8/material_maker_1_8.dmg
    credit: Material Maker contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Material Maker works in two modes. In the material editor you connect nodes that generate, transform and combine patterns until they describe a surface. In a paint project you load a 3D model and brush that surface onto it.

Brushes are node graphs too, so anything the editor can generate can become a brush. A paint project holds three kinds of layer:

- Paint layers, which you brush freehand, along lines, as stamps or with a fill.
- Procedural layers, which cover the whole model with one brush.
- Mask layers, which hide or reveal the layers grouped under them.

Each layer can carry albedo, metallic, roughness, emission and depth. One painting engine projects the brush from the current view and crosses seams, while the other works in texture space and does not stretch the result.

Models come in as OBJ, GLB, glTF or FBX. They must be a single mesh that already has texture coordinates. Adobe Substance 3D Painter unwraps a model for you when you import it, so here that step belongs in Blender or another 3D app first.

Materials export as PNG maps, with ready-made material files for Godot and Unity and a script that builds the material in Unreal Engine 5. A command line exports them in batches.

Version 1.8 is a universal app, signed and notarized. Apple silicon Macs need macOS 11 or later, and the Intel half is marked for 10.12 or later. The program is built on the Godot engine and also runs on Windows and Linux.

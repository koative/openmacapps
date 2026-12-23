---
name: "SculptForge"
summary: "Sculpts dense 3D meshes with clay, crease and move brushes, masks and remeshing, then paints and exports them for game engines."
category: "Design"
tags:
  - 3d-modeling
  - 3d
  - cross-platform
alternativeTo:
  - zbrush
repository: "https://github.com/islandmed/SculptForge"
website: "https://sculptforge.app"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/islandmed/SculptForge/blob/main/LICENSE"
download: "https://github.com/islandmed/SculptForge/releases/latest"
macos: "11"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/islandmed/SculptForge"
  - "https://github.com/islandmed/SculptForge/blob/main/LICENSE"
  - "https://github.com/islandmed/SculptForge/blob/main/LICENSE-EXCEPTION.md"
  - "https://github.com/islandmed/SculptForge/blob/main/docs/features.md"
  - "https://github.com/islandmed/SculptForge/releases/tag/v0.15.4"
  - "https://sculptforge.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/islandmed/SculptForge/blob/main/assets/branding/sculptforge.icns
    credit: SculptForge contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

SculptForge shapes 3D models the way clay is shaped: you push, pull, smooth and crease a dense mesh with brushes, with symmetry and tablet pressure. Classic sculpting keys can be chosen at the first start, so Alt and Shift modifiers and Ctrl masking behave as experienced sculptors expect. Models come in as OBJ, FBX, glTF or USD.

The toolset covers a full sculpting pass.

- Brushes include Clay, Smooth, Move, Inflate, Crease, Flatten, Pinch, Trim and Layer, with alphas from any grayscale image.
- Masks, face groups and separate parts, such as eyes or armour, each with its own undo history.
- Voxel remesh, quad remesh, subdivision levels, dynamic topology and decimation.
- Vertex painting and texture painting on automatic UV maps up to 8K.
- Sculpt layers that work as blend shapes.

For games and film pipelines it builds LOD chains in one click and exports FBX, glTF, OpenUSD, OBJ, PLY and STL. Send to Unreal updates the asset in a running Unreal Editor, and a Blender add-on moves objects back and forth. Gaussian splat captures from phone apps open as reference or convert to meshes.

Optional AI features are free to start. Brush Lab turns a description into a new brush, and Generate 3D makes a model from a sketch or text through public Hugging Face demos or a service you choose. Nothing in the app is paywalled, and it has no account or telemetry. Maxon's ZBrush does the same kind of sculpting with closed code; SculptForge is GPL-licensed and also runs on Linux and Windows.

The Mac build is one universal app for Apple silicon and Intel, and its executable targets macOS 11 or later. Version 0.15.4 is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy & Security. The code is GPL-3.0-or-later, with an exception that lets scripts and add-ons using its API carry any licence.

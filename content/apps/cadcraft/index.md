---
name: "CADCraft"
summary: "Drafts 2D technical drawings from a typed command line with snaps, layers, dimensions and hatches, saving DXF and DWG files."
category: "Design"
tags:
  - cad
  - 2d-drawing
  - drafting
  - dxf
  - dwg
alternativeTo:
  - autocad
repository: "https://github.com/storytold/cadcraft"
website: "https://getartcraft.com/apps/cadcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/cadcraft/blob/main/LICENSE-APACHE"
download: "https://github.com/storytold/cadcraft/releases/latest"
macos: "11"
arch: both
notarized: true
homebrew: "cadcraft"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/cadcraft"
  - "https://github.com/storytold/cadcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/cadcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/cadcraft/blob/main/ROADMAP.md"
  - "https://github.com/storytold/cadcraft/releases/tag/v0.21.0"
  - "https://getartcraft.com/apps/cadcraft"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "CADCraft editing an apartment floor plan, with drafting tools on the left and layer properties on the right."
    source: "https://github.com/storytold/cadcraft/blob/aca7c15b442a4aa14cc85645340fefdd07db8722/docs/images/ui-apartment.png"
    credit: "CADCraft contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/cadcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.cadcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/storytold/cadcraft/blob/aca7c15b442a4aa14cc85645340fefdd07db8722/docs/images/ui-apartment.png"
    credit: "CADCraft contributors"
    license: "MIT OR Apache-2.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

CADCraft draws 2D technical drawings from a typed command line. Type `L`, click a point, enter `@5<45` and press Return, and a line appears at that length and angle. Prompts offer keywords you can click, aliases autocomplete, and a right-click repeats the last command.

The drawing set covers lines, polylines with arcs and widths, circles, arcs, ellipses, splines, polygons and text. Trim, extend, offset, fillet, chamfer, arrays and grips handle the editing, while object snaps, polar tracking and ortho keep points exact. Further in:

- layers that freeze, lock and switch off, with linetypes, lineweights and true colour
- associative dimensions with full dimension styles, multileaders and tables
- hatches picked from inside a boundary, and blocks with attributes
- geometric and dimensional constraints that re-solve after every edit
- paper-space layouts with scaled viewports, page setups, plotting and PDF export

DXF files from R12 to 2018 open directly and save as 2000 to 2018. DWG goes through the open-source acadrust library, and its oldest and newest versions have seen little testing. SHX fonts are not read yet, so their text falls back to CADCraft's own stroke font.

AutoCAD is the program it follows, command names included. CADCraft is a clean-room rewrite with none of Autodesk's code, so existing DWG and DXF drawings open without AutoCAD installed. There is no 3D modelling yet. The project calls itself pre-alpha and rates it at under 40 percent ready for real work. It checks online for updates, and that can be turned off.

The Mac download is a universal disk image for Apple silicon and Intel, signed and notarized, for macOS 11 or later. It needs no account or subscription. A separate command-line tool converts drawings and drives the same commands for scripts and AI agents over MCP.

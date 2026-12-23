---
name: "openSolid"
summary: "Models parts, assemblies and drawings from sketches and a feature tree in a SolidWorks-like window."
category: "Design"
tags:
  - cad
  - 3d-modeling
  - mcp
  - engineering
alternativeTo:
  - solidworks
repository: "https://github.com/winterlzd/openSolid"
website: "https://github.com/winterlzd/openSolid"
license: "MIT"
licenseUrl: "https://github.com/winterlzd/openSolid/blob/main/LICENSE"
download: "https://github.com/winterlzd/openSolid/releases/latest"
freeDownload: true
macos: "13"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/winterlzd/openSolid"
  - "https://github.com/winterlzd/openSolid/blob/main/LICENSE"
  - "https://github.com/winterlzd/openSolid/releases/tag/v2.8.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/winterlzd/openSolid/blob/main/desktop/resources/icon.png
    credit: openSolid contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

openSolid builds solid parts the way mechanical CAD programs do. Draw a sketch on a plane, set its dimensions, then extrude, revolve, sweep or cut it. Each step stays in a feature tree, and a double click changes a dimension and rebuilds the model.

- Assemblies position parts with mates and check clearance, interference, mass and center of gravity.
- Drawings take their views from the model, with dimensions, center marks and a parts list.
- Sheet metal, surfaces, equations and configurations are included.
- STEP and IGES files can be exchanged, and FreeCAD geometry can be read.
- Twenty-two materials set both the look of a part and its density.

The layout and shortcuts will be familiar from SolidWorks, which has no Mac version. Compatibility with its files is partial: some parts open as solids, a few features can be rebuilt, and assemblies arrive in their saved position. Drawings from SolidWorks show only the stored preview.

The project calls itself a prototype. Test it on parts that do not matter before relying on it for manufacturing, and export a STEP copy of your work.

A local server for AI assistants starts with the app at 127.0.0.1:1206. Programs on the same Mac can use it to change documents and write files. The variable `OPEN_SOLID_MCP_DISABLED=1` turns it off.

Version 2.8.0 needs an Apple silicon Mac with macOS 13 or later. It is ad-hoc signed and not notarized. The code is under the MIT License, and the bundled geometry engine, Open CASCADE, is under the LGPL. Documentation is mostly in Chinese, with an English overview.

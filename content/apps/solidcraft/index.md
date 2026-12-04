---
name: "SolidCraft"
summary: "Designs parts and assemblies from constrained sketches on an editable feature timeline that rebuilds when a dimension changes."
category: "Design"
tags:
  - cad
  - 3d-modeling
  - parametric
  - cross-platform
alternativeTo: ["autodesk-fusion", "solidworks"]
repository: "https://github.com/tangency-labs/solidcraft"
website: "https://solidcraft.io"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/tangency-labs/solidcraft/blob/main/LICENSE-MIT"
download: "https://github.com/tangency-labs/solidcraft/releases/latest"
macos: "11"
arch: both
notarized: true
homebrew: "solidcraft"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/tangency-labs/solidcraft"
  - "https://github.com/tangency-labs/solidcraft/blob/main/LICENSE-MIT"
  - "https://github.com/tangency-labs/solidcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/tangency-labs/solidcraft/blob/main/LICENSE-BRAND"
  - "https://github.com/tangency-labs/solidcraft/releases/tag/v0.54.1"
  - "https://solidcraft.io"
assets:
  - path: ./assets/icon.png
    source: https://github.com/tangency-labs/solidcraft/blob/main/assets/icons/app/macos/exports/icon.icns
    credit: SolidCraft maintainers
    license: LicenseRef-SolidCraft-Brand; shown only to identify the app, as section 2c allows; trademarks retained
icon: ./assets/icon.png
---

SolidCraft builds solid parts the parametric way. You draw a sketch from lines, arcs, splines and text, pin it down with dimensions and constraints, and turn it into a solid with extrude, revolve, sweep or loft. Every step lands on a timeline you can go back and edit. Change a dimension in the Parameters panel and the whole model rebuilds from it.

The feature set reaches past simple blocks.

- Fillets, chamfers, shells, drafts, holes, threads, patterns, mirrors and boolean combines.
- Parameters with unit-aware expressions, and configurations of the same part.
- Assemblies with joints, motion studies, interference checks and mass properties.
- Sheet metal with flanges, hems and flat patterns.
- STEP, IGES, 3MF, STL, OBJ and glTF import and export, plus URDF export for robotics.

The geometry kernel and the constraint solver are the project's own, written in Rust. The same commands drive the desktop app, a version that runs in the browser, a headless command-line tool and a built-in MCP server through which AI agents can model.

The project calls itself early but usable for simple parts, and checks itself against public reference parts for volume, area and centre of mass. Autodesk Fusion and SOLIDWORKS go much further, with 2D engineering drawings among the things SolidCraft does not list yet. In return its code is open, and unlike SOLIDWORKS it runs on the Mac.

The Mac download is one universal app for Apple silicon and Intel and needs macOS 11 or later. Version 0.54.1 is signed and notarized, and Homebrew's own cask installs it from the project's releases. The code is MIT or Apache-2.0, at your choice, while the name and icon fall under a separate brand licence.

---
name: "FigCraft"
summary: "Designs app and web screens with auto layout, components and variables, and links frames into clickable prototypes."
category: "Design"
tags:
  - ui-design
  - prototyping
  - vector
  - collaboration
  - cross-platform
  - mcp
alternativeTo:
  - figma
  - adobe-xd
  - sketch
repository: "https://github.com/storytold/figcraft"
website: "https://getartcraft.com/apps/figcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/figcraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/figcraft/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "figcraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/figcraft"
  - "https://github.com/storytold/figcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/figcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/figcraft/releases/tag/v0.19.0"
  - "https://getartcraft.com/apps/figcraft"
  - "https://www.figma.com/design/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/figcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.figcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

FigCraft designs app and web screens on a canvas. You draw frames, fill them with auto layout, turn repeated pieces into components with variants, and link frames into a prototype you can click through. The toolbar, layers list and Design panel are arranged as in Figma.

The difference is where your work lives. FigCraft saves plain `.figcraft` files on your disk, has no account or telemetry, and works offline. Its developers rebuilt it without Figma's code, so `.fig` files open only on a best-effort basis, and it has not yet been tried on real-world design files.

- Auto layout with wrap and grid tracks, minimum and maximum sizes, and constraints
- Variables for colors, numbers, strings and booleans, with modes for light and dark
- Vector networks, a shape builder and boolean groups whose shapes stay editable
- Prototype links with animated transitions, exported as one HTML file that opens offline
- Inspect mode with measurements, annotations and generated CSS, React, SwiftUI and other code
- Sandboxed WebAssembly plugins of its own, rather than Figma plugins

Live editing with other people is a preview. Sharing online uploads the file to a server, by default a public one the project runs, and the server stores it unencrypted. Anyone with the join code or link can edit. You can host your own server or share over the local network instead, which needs no server.

FigCraft is in early alpha. Version 0.19.0 is a universal build for Apple silicon and Intel Macs, needs macOS 11 or later and is notarized by Apple. A command-line tool and an MCP server expose its 400-plus commands, so scripts and AI agents can build and export designs.

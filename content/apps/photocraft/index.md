---
name: "PhotoCraft"
summary: "Edits photos and graphics in layers, with adjustment layers, masks, type and layer styles, and opens and saves layered PSD files."
category: "Design"
tags:
  - image-editor
  - photography
  - graphics
  - psd
  - cross-platform
  - mcp
alternativeTo: ["photoshop"]
repository: "https://github.com/storytold/photocraft"
website: "https://getartcraft.com/apps/photocraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/photocraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/photocraft/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "photocraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/photocraft"
  - "https://github.com/storytold/photocraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/photocraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/photocraft/releases/tag/v0.23.1"
  - "https://getartcraft.com/apps/photocraft"
  - "https://www.adobe.com/products/photoshop.html"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "PhotoCraft editing a landscape painting with a Sierra Nevada headline, with type settings and layers on the right."
    source: "https://github.com/storytold/photocraft/blob/ebc0248071b1adb0dfb0f55b3c7d8c0f34a99e3a/docs/images/photocraft-type.jpg"
    credit: "PhotoCraft contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/photocraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.photocraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/storytold/photocraft/blob/ebc0248071b1adb0dfb0f55b3c7d8c0f34a99e3a/docs/images/photocraft-type.jpg"
    credit: "PhotoCraft contributors"
    license: "MIT OR Apache-2.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

PhotoCraft edits images in layers. You open a photo or a layered Photoshop file, stack adjustment layers, masks, type and shapes on top, then save it back as PSD or export a flat copy. Menus, panels and shortcuts sit where Photoshop puts them, so ⌘J still duplicates a layer.

The ArtCraft team calls it a clean-room rebuild of Photoshop. None of Adobe's code is in it; the team worked from public file specifications and from how the original behaves. For you, the result is that PSD and PSB documents open with their layers, adjustment layers, layer styles and type still editable, and save back in a form a Photoshop user can open. Photoshop plug-ins do not run, and Adobe's generative AI features have no counterpart.

- Sixteen adjustment layers, among them Curves, Levels, Channel Mixer and Color Lookup with `.cube` files
- Layer styles such as Drop Shadow, Bevel & Emboss and Stroke, which also work on live type
- Marquees, lassos and the Magic Wand, plus Select Subject and Object Selection, which run on the Mac with no account or cloud service
- Filters that preview on the canvas, and smart objects whose filters stay editable
- RGB, CMYK, Lab and Grayscale documents at 8, 16 or 32 bits per channel, with ICC profiles and soft proofing

Besides PSD, it reads GIMP XCF, Krita, Paint.NET and OpenRaster files. Affinity documents open read only.

PhotoCraft is in early alpha. Its developers say plainly that it cannot yet stand in for Photoshop in daily professional work, and some tools are still missing. Version 0.23.1 is a universal build for Apple silicon and Intel Macs that needs macOS 11 or later and is notarized by Apple. A separate command-line tool applies the same edits to a folder of images and can serve as an MCP server for AI agents.

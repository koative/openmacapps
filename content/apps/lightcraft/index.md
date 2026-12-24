---
name: "LightCraft"
summary: "Catalogs photos and develops RAW files with non-destructive light, color and mask adjustments, then exports finished copies."
category: "Design"
tags:
  - photography
  - raw-editor
  - photo-library
  - cross-platform
  - mcp
alternativeTo: ["lightroom", "capture-one"]
repository: "https://github.com/storytold/lightcraft"
website: "https://getartcraft.com/apps/lightcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/lightcraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/lightcraft/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "lightcraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/lightcraft"
  - "https://github.com/storytold/lightcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/lightcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/lightcraft/releases/tag/v0.22.0"
  - "https://github.com/storytold/lightcraft/blob/main/docs/gaps.md"
  - "https://getartcraft.com/apps/lightcraft"
  - "https://www.adobe.com/products/photoshop-lightroom.html"
  - "https://www.captureone.com/"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "LightCraft editing a lavender field picture, with presets, color sliders, a histogram and a filmstrip."
    source: "https://github.com/storytold/lightcraft/blob/5d42c68594d8c072158739690787f6b080d1787b/docs/images/presets-mixer.jpg"
    credit: "LightCraft contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/lightcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.lightcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/storytold/lightcraft/blob/5d42c68594d8c072158739690787f6b080d1787b/docs/images/presets-mixer.jpg"
    credit: "LightCraft contributors"
    license: "MIT OR Apache-2.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

LightCraft keeps a library of your photos and develops RAW files without touching the originals. You import a folder, cull with ratings, flags and color labels, then work through the Light, Color, Effects and Tone Curve panels. Every change is stored as a setting and applied when you export.

The app is modelled on Adobe Lightroom Classic and reads the Camera Raw develop settings that Lightroom writes into XMP sidecar files. Its developers wrote it and its RAW decoders from public documentation, without Adobe's code or other projects' decoders. That leaves gaps. Measured color calibration exists for one camera so far, some compressed CR3, ORF and Nikon files show only their embedded JPEG preview, and there is no tethered shooting, which Capture One users rely on.

- Masks painted with a brush, drawn as linear or radial gradients, or picked by luminance and color range, each with its own local adjustments
- Library views by date, album and folder, with search on fields such as rating, ISO and camera
- HDR and panorama merges saved as DNG
- Export to JPEG, TIFF, PNG, WebP, AVIF, JPEG XL or DNG, with watermarks and naming templates
- Print layouts and contact sheets saved as PDF

Object and text-prompt masks, AI Denoise and face recognition need models you download separately; the Subject and Sky masks work without them. The library is a log file on your own disk, with no account or cloud sync.

LightCraft is alpha software. Version 0.22.0 is a universal build for Apple silicon and Intel Macs, needs macOS 11 or later and is notarized by Apple. A command-line tool and an MCP server let scripts and AI agents run the same commands as the interface.

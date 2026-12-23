---
name: "DesignCraft"
summary: "Lays out magazines, brochures and books with threaded text frames and styles, and exports print-ready PDF, EPUB and IDML."
category: "Design"
tags:
  - page-layout
  - publishing
  - print
  - typography
  - cross-platform
  - mcp
alternativeTo:
  - adobe-indesign
  - microsoft-publisher
repository: "https://github.com/storytold/designcraft"
website: "https://getartcraft.com/apps/designcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/designcraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/designcraft/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "designcraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/designcraft"
  - "https://github.com/storytold/designcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/designcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/designcraft/releases/tag/v0.22.0"
  - "https://github.com/storytold/designcraft/blob/main/ROADMAP.md"
  - "https://getartcraft.com/apps/designcraft"
  - "https://www.adobe.com/products/indesign.html"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/designcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.designcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DesignCraft lays out pages for magazines, brochures and books. You set up spreads and parent pages, thread one story through several text frames and columns, wrap it around pictures and export a PDF for the printer. Paragraph and character styles, swatches and tables sit where InDesign users look for them.

The team wrote it from public documentation without Adobe's code. What that gets you is a way in and out of InDesign: DesignCraft imports and exports IDML, imports `.indd` documents and also saves editable PowerPoint files. It is still at the pre-alpha stage, so proof its output before anything goes to press.

Text is set by a Knuth-Plass composer, which weighs a whole paragraph before it picks line breaks. Line breaks come out the same on screen and in the PDF. Other type controls include:

- dictionary hyphenation in many languages, including Hindi and Tamil
- optical margin alignment and a baseline grid
- Arabic and CJK composition settings carried over from IDML
- anchored frames for notes and callouts that move with their text

PDF export covers PDF/X-4 and PDF/A-2b, with CMYK and spot colors, bleed and crop marks. EPUB is there for e-books. Placed images stay linked to their files on disk, with status, update and relink controls.

Version 0.22.0 is a universal build for Apple silicon and Intel Macs. It needs macOS 11 or later and is notarized by Apple. There is no subscription or license server, and an MCP server lets AI agents run the same commands as the menus.

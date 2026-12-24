---
name: "CrossGen"
summary: "Local-first image workspace for generating and editing images with your own API keys, through a desktop app, a CLI or MCP."
category: "AI"
tags:
  - image-generation
  - mcp
  - local-first
  - agents
repository: "https://github.com/Bliveren/CrossGen"
website: "https://www.corgnitor.com/products/crossgen"
license: "MIT"
licenseUrl: "https://github.com/Bliveren/CrossGen/blob/main/LICENSE"
download: "https://github.com/Bliveren/CrossGen/releases/latest"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Bliveren/CrossGen"
  - "https://github.com/Bliveren/CrossGen/blob/main/LICENSE"
  - "https://github.com/Bliveren/CrossGen/releases"
  - "https://www.corgnitor.com/products/crossgen"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Bliveren/CrossGen/main/build/icon.icns"
    credit: "Nowo, Corgnitor and CrossGen contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Generate, edit, and organize AI images inside one desktop workspace, then reuse your outputs as reference images for the next run. The same runtime powers a JSON CLI and a local stdio MCP server, sharing your API profiles, queue, History, and Gallery. Once you install the app, CLI and MCP use require no separate Node.js, npm, pnpm, global package, or local HTTP service.

You must supply your own API keys, and the Mac release only ships Apple silicon builds. The released v0.3.4 version does not support real video generation or video editing, though you can import and preview GIF and video assets. A newer release is still in development.

Image controls cover quality from auto through max, custom dimensions in multiples of 16 up to 4K, background options, and PNG, JPEG, or WebP output. Edits accept up to 16 reference images, masks, and inpainting, and requests can return up to 10 images with streaming previews. Model discovery probes exact provider IDs before enabling a launch. Separating GPT Image 2, 2.5 variants, and Gemini models is planned for the unreleased v0.3.5.

The Codex plugin defaults to readonly mode; paid generation, asset export, destructive actions, queue changes, and local path disclosure need explicit confirmation. CrossGen also handles `crossgen://` AppLink provider imports with a confirmation dialog. It stores API keys with local protection, never logs them, and never shows them in full.

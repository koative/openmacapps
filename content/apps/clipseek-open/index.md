---
name: "ClipSeek Open"
summary: "Finds photos and short videos on your Mac from a sentence or a sample picture, using a local AI model."
category: "Media"
tags:
  - photo-library
  - photos
  - search
  - video
  - local-ai
  - mcp
  - cross-platform
repository: "https://github.com/clipseeklab/clipseek"
website: "https://clipseek.ai"
license: "Apache-2.0"
licenseUrl: "https://github.com/clipseeklab/clipseek/blob/main/LICENSE"
download: "https://github.com/clipseeklab/clipseek/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/clipseeklab/clipseek"
  - "https://github.com/clipseeklab/clipseek/blob/main/LICENSE"
  - "https://github.com/clipseeklab/clipseek/releases/tag/v0.1.0"
  - "https://clipseek.ai"
  - "https://github.com/clipseeklab/clipseek/blob/main/THIRD_PARTY_NOTICES.md"
  - "https://github.com/clipseeklab/clipseek/blob/main/docs/mcp.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/clipseeklab/clipseek/blob/main/src-tauri/icons/icon.icns
    credit: ClipSeek Open contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Describe a scene, such as "a sunset by the sea", and ClipSeek Open lists the photos and clips that match. You can also start from a picture and look for others like it. Nothing has to be tagged or named beforehand.

Before the first search, download the model and create a library. The app then goes through the folders you add and builds an index. Your files stay where they are, since the library only points to them. Folders and tags inside the app help to sort the results.

The search runs on Google's EmbeddingGemma 2 model, on your own computer. An internet connection is needed for the model download of about 540 MB and not after that. Three precision levels trade speed for accuracy, and switching between them rebuilds the index.

Videos have a limit. Each clip is indexed as a whole and can be at most 32 seconds long, so a result is the full clip and never a moment inside it.

An optional MCP interface lets an AI client search the library.

The project recommends 16 GB of memory and 10 GB of free disk space. ClipSeek Open needs macOS 14 or later. On Apple silicon it uses the graphics chip, and on Intel it runs on the processor alone. The Intel build has not been tried on a physical Mac yet.

This is the first release. Its Mac builds are neither signed with a developer certificate nor notarized, and the signature is incomplete, so macOS may call the app damaged.

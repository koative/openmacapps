---
name: "AniCraft"
summary: "Animates vector drawings on a timeline with keyframes, classic and shape tweens, symbols and onion skinning, and opens .fla files."
category: "Design"
tags:
  - animation
  - 2d
  - vector
  - cross-platform
  - mcp
alternativeTo: ["adobe-animate"]
repository: "https://github.com/storytold/anicraft"
website: "https://getartcraft.com/apps/anicraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/anicraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/anicraft/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "anicraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/anicraft"
  - "https://github.com/storytold/anicraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/anicraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/anicraft/releases/tag/v0.3.0"
  - "https://getartcraft.com/apps/anicraft"
  - "https://www.adobe.com/products/animate.html"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "AniCraft with an animation scene on the stage, a layered timeline below and a properties panel on the right."
    source: "https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/docs/images/shot-1-stage.png"
    credit: "AniCraft contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/anicraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.anicraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/docs/images/shot-1-stage.png"
    credit: "AniCraft contributors"
    license: "MIT OR Apache-2.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

AniCraft animates vector drawings on a timeline. You draw on the stage with the Pen, Pencil and shape tools, set keyframes on layers, and let classic or shape tweens fill in the frames between them. Onion skinning shows the neighbouring frames while you draw in-betweens by hand.

Anyone who learned Flash or Adobe Animate will recognise the stage, the Library and Properties panels, and shortcuts such as F6 for a new keyframe. The project rebuilt that workflow without Adobe's code. It can open `.fla` and XFL documents, but motion tweens from XFL and most ActionScript do not come across. Frame scripts that only control the timeline still run.

- Merge drawing, where overlapping shapes on a layer cut into each other, with Object Drawing to keep them separate
- Graphic symbols and movie clips with nested timelines and loop modes
- Mask, guide and motion-guide layers, grouped in nestable folders
- Classic tweens with eight easing presets or a custom curve, and shape tweens that morph one outline into another

Export covers PNG frames and sequences, animated GIF, SVG frames, sprite sheets and Lottie. WebM and MP4 need ffmpeg installed separately. The native `.anicraft` format is documented JSON, so other tools can read it.

AniCraft is in early alpha and not ready for production animation work. Version 0.3.0 runs on Apple silicon and Intel Macs with macOS 11 or later, and the download is notarized. A command-line tool renders a GIF without opening a window, and an MCP server gives AI agents the same commands as the interface.

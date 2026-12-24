---
name: "Friction"
summary: "A motion graphics app for animating vector and raster artwork, text and effects for video or animated SVG on the web."
category: "Design"
tags:
  - animation
  - motion-graphics
  - vector
  - svg
  - 2d
  - cross-platform
alternativeTo:
  - adobe-after-effects
repository: https://github.com/friction2d/friction
website: https://friction.graphics
license: "GPL-3.0-only"
licenseUrl: https://github.com/friction2d/friction/blob/main/LICENSE.md
download: https://friction.graphics/download.html
macos: "11"
arch: both
notarized: false
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/friction2d/friction
  - https://github.com/friction2d/friction/blob/main/LICENSE.md
  - https://friction.graphics/download.html
  - https://github.com/friction2d/friction/releases
  - https://github.com/friction2d/friction-icon-theme
  - https://friction.graphics/privacy.html
  - https://friction.graphics/documentation/export.html
  - https://friction.graphics/releases/friction-100.html
  - https://www.adobe.com/products/aftereffects.html
assets:
  - path: ./assets/icon.png
    source: https://github.com/friction2d/friction-icon-theme/blob/main/friction.icns
    credit: "Friction contributors; Friction logo by Nic Kraneis"
    license: "CC-BY-SA-4.0 (Friction icon theme); trademarks retained"
---

Friction animates shapes, text and imported artwork on a timeline, then renders the result to video or exports it as animated SVG for a web page. You set keyframes, shape the motion in graph views, and apply path, text and transform effects.

Expressions written in JavaScript can drive parameters, with a built-in editor that offers autocompletion. Several scenes, viewers and timelines can be open together. Shader effects are available but marked experimental.

SVG export covers only part of what the canvas can show. Transforms, gradients, text, images, masking, blur, shadows and shape morphing carry over, so preview in a browser before you rely on a scene.

Compared with Adobe After Effects, Friction is free software under GPL-3.0 that grew out of the enve project, and animated SVG is one of its main outputs. The developers say it has no network access and collects no data.

Version 1.0.0 is a universal build for Apple silicon and Intel that needs macOS 11 or later and at least 4 GB of RAM; 16 GB and Apple silicon are recommended. The Mac binaries are not signed, so the first launch may take extra steps. Windows and Linux builds are also published.

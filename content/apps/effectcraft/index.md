---
name: "EffectCraft"
summary: "Animates layers, text and shapes in compositions with keyframes, expressions, 3D cameras and over 300 effects."
category: "Media"
tags:
  - motion-graphics
  - visual-effects
  - compositing
  - animation
  - lottie
  - cross-platform
alternativeTo: ["adobe-after-effects"]
repository: "https://github.com/storytold/effectcraft"
website: "https://getartcraft.com/apps/effectcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/effectcraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/effectcraft/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "effectcraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/effectcraft"
  - "https://github.com/storytold/effectcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/effectcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/effectcraft/releases/tag/v0.26.0"
  - "https://getartcraft.com/apps/effectcraft"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/effectcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.effectcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

EffectCraft builds animated titles, motion graphics and composites out of layers. You stack solids, shapes, text, footage and nested compositions, animate their properties with keyframes, add effects and send the result to a render queue. Panels, the single-key property shortcuts and the expression language follow Adobe After Effects, so `wiggle`, `loopOut` and the pick-whip behave the way an After Effects user expects.

The resemblance is a clean-room rebuild from public documentation. It does not open After Effects projects or load After Effects plug-ins. Work is saved as `.ecproj`, a versioned JSON file that diffs cleanly in Git.

- 308 built-in effects, from Fractal Noise and Turbulent Displace to particle, shatter and caustics simulations.
- Shape layers with trim paths and repeaters, pen-drawn masks with feather, and track mattes.
- 3D layers with one- and two-node cameras, depth of field, and lights that cast soft shadows.
- Puppet pins that bend a layer's mesh, with pin recording for quick rigs.
- Lottie import and export with no plug-in, for animations headed to a website or an app.

The render queue writes H.264, HEVC and AV1 in MP4, ProRes with alpha, WebM, EXR and PNG sequences, and animated GIF. All of the encoders are Rust code shared with its sibling, FilmCraft. Roto Brush and face tracking can use small machine-learning models that download only when you switch them on in Settings. The developer says the app sends no telemetry.

EffectCraft is alpha software; its first commit landed in October 2026, and it is not yet meant for client work. Version 0.26.0 is a universal app for Apple silicon and Intel Macs on macOS 11 or later, signed and notarized.

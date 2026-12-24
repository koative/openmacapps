---
name: "Spatial Slideshow"
summary: "Turns Photos albums into 3D spatial slideshows with Apple's own models, plus optional local edge expansion."
category: "Media"
tags:
  - photo-library
  - images
  - 3d
repository: "https://github.com/elliotttate/SpatialSlideshow"
website: "https://github.com/elliotttate/SpatialSlideshow"
license: "MIT"
licenseUrl: "https://github.com/elliotttate/SpatialSlideshow/blob/main/LICENSE"
download: "https://github.com/elliotttate/SpatialSlideshow/releases"
macos: "27"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/elliotttate/SpatialSlideshow"
  - "https://github.com/elliotttate/SpatialSlideshow/blob/main/LICENSE"
  - "https://github.com/elliotttate/SpatialSlideshow/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/elliotttate/SpatialSlideshow/main/Assets/SpatialSlideshow.iconset/icon_512x512%402x.png"
    credit: "Elliott Tate and Spatial Slideshow contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Select an album in Apple Photos or local image files to turn them into a moving 3D slideshow with macOS's Photos Reframe models. Spatial Slideshow prepares upcoming items while playback runs. While paused on a live 3D photo, drag over the image, scroll with two fingers, or hold W, A, S, or D to explore the viewpoint.

Press ⌘, to configure camera paths, duration, framing, fades, shuffle, and local music. A bundled screen saver plays cached clips or live scenes independently without Photos access, downloads, or AI inference while idle.

- Real-time 3D mode targets 60 fps and stores scenes in a 4 GiB cache so motion changes skip regeneration.
- Edge expansion is on by default (Apple Fast Clean Up, 10% per edge) and adds 1% to 20% per side via Apple, FLUX.2 Klein MLX, or Draw Things.
- Standard backends run locally, while iCloud photos require network access and local FLUX models need about 16 GB of free space.
- File slideshows export to MP4; streaming Photos albums have no combined export.

Spatial Slideshow requires an Apple silicon Mac running macOS 27 and Photos spatial model assets. The developer says its private frameworks were verified only on one macOS 27 machine, so other builds may behave differently. A hidden Apple Photos Extend research backend uses Apple's online service and needs a temporary SIP-disabled setup. The download is signed and notarized by Apple.

---
name: "LocalSR"
summary: "Upscales, denoises and restores photos and videos with AI models that run on your Mac, with a before-and-after slider."
category: "Media"
tags:
  - images
  - video
  - local-ai
  - batch-processing
  - cross-platform
alternativeTo:
  - topaz-gigapixel
repository: "https://github.com/HerRei/local-upscale"
website: "https://localsr.com"
license: "MIT"
licenseUrl: "https://github.com/HerRei/local-upscale/blob/main/LICENSE"
download: "https://herrei.github.io/localsr/download/"
macos: "14"
arch: apple-silicon
notarized: true
homebrew: "localsr"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/HerRei/local-upscale"
  - "https://github.com/HerRei/local-upscale/blob/main/LICENSE"
  - "https://github.com/HerRei/local-upscale/releases/tag/v0.6.4-beta"
  - "https://herrei.github.io/localsr/download/"
  - "https://github.com/HerRei/local-upscale/blob/main/docs/model-licenses.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/HerRei/local-upscale/blob/main/packaging/icons/LocalSR.icns
    credit: LocalSR contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

LocalSR enlarges a photo by 2, 3 or 4 times with a super-resolution model running on your own computer. Choose an image, pick Quick or Best, and drag the slider to compare the result with the original, or hold M to flip back to it. Quick runs SPAN NomosUni, while Best runs RealPLKSR NomosWebPhoto, which takes longer and keeps more photo detail.

Before enlarging, other models can remove noise, blur and JPEG artefacts, or colourise black-and-white pictures. The model library also holds HAT, Real-ESRGAN, SwinIR, NAFNet, SCUNet, FBCNN and DDColor. Each model shows its size, licence and source before you download it.

- Video is enhanced frame by frame, keeping the original timing, rotation and audio, and saved as AV1, VP9, FFV1, HEVC or ProRes.
- Folders and queues process many files at once, and a recipe saves a set of steps for reuse.
- Prompt-based editing with FLUX.2 klein and similar models is marked experimental.
- A benchmark reports how many megapixels per second your Mac can upscale.

It reads JPEG, PNG, WebP, TIFF, AVIF, GIF, HEIC, JPEG XL and camera RAW files, and writes PNG, JPEG, TIFF, WebP or HEIC. Images never leave the computer; only the model files are downloaded. Topaz Gigapixel enlarges still images and leaves video to a separate program, while LocalSR takes both in one window.

Version 0.6.4-beta needs an Apple silicon Mac with macOS 14 or later, and Intel Macs are not supported. The download is signed, notarized and updates itself. The project still labels its releases as beta.

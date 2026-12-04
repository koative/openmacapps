---
name: "EXR Converter"
summary: "Turns EXR sequences into ProRes or H.264 dailies with slates and burn-ins, and video back into EXR, with OpenColorIO throughout."
category: "Media"
tags:
  - video
  - video-converter
  - photography
  - quick-look
  - cross-platform
repository: "https://github.com/derek-rein/exr-converter"
website: "https://vfx.systems/exr-converter"
license: "MIT"
licenseUrl: "https://github.com/derek-rein/exr-converter/blob/main/LICENSE"
download: "https://github.com/derek-rein/exr-converter/releases/latest"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/derek-rein/exr-converter"
  - "https://github.com/derek-rein/exr-converter/blob/main/LICENSE"
  - "https://github.com/derek-rein/exr-converter/releases/tag/v0.14.4"
  - "https://vfx.systems/exr-converter"
assets:
  - path: ./assets/icon.png
    source: https://github.com/derek-rein/exr-converter/blob/main/resources/icons/icon.icns
    credit: EXR Converter contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

EXR Converter moves footage between the image sequences visual effects work in and the video files editors and reviewers use. Drop an OpenEXR, DPX, CinemaDNG, PNG or JPEG sequence on the EXR to video tab and it encodes ProRes, DNxHR, CineForm, HEVC, H.264 or FFV1. The video to EXR tab goes the other way, including Apple ProRes RAW clips.

For dailies it adds a slate frame, per-frame burn-ins with show, shot, version and frame tokens, and a tiled watermark, all previewed before you encode. Colour runs through OpenColorIO in both directions, with the ACES Studio config and extra camera logs bundled. You can also point it at your own `.ocio` file or a local Nuke config.

- A proxy tab makes half-size ProRes Proxy files next to each clip, keeping timecode and audio, and can watch a folder.
- A transcode tab batch-converts video to ProRes, DNxHR, H.264, HEVC or AV1.
- Optional Quick Look and Finder thumbnail extensions for EXR and DPX files.
- A command-line tool with the same functions, for scripts and pipelines.

The interface is PySide6 over FFmpeg and OpenImageIO, targeting the VFX Reference Platform for 2026. Versions for Windows and Linux come from the same code. The developer's site asks for a free account before downloading, while the GitHub releases page offers the same files without one. Version 0.14.4 has separate Apple silicon and Intel DMGs, signed and notarized.

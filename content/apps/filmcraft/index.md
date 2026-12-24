---
name: "FilmCraft"
summary: "Cuts, trims, grades and mixes video on a multitrack timeline, with its own codecs and Premiere-style panels."
category: "Media"
tags:
  - video
  - video-editor
  - timeline
  - color-grading
  - cross-platform
alternativeTo: ["adobe-premiere-pro", "final-cut-pro", "davinci-resolve"]
repository: "https://github.com/storytold/filmcraft"
website: "https://getartcraft.com/apps/filmcraft"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/filmcraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/filmcraft/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "filmcraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/filmcraft"
  - "https://github.com/storytold/filmcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/filmcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/filmcraft/releases/tag/v0.21.0"
  - "https://getartcraft.com/apps/filmcraft"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "FilmCraft editing an Apollo 11 sequence, with effect controls, a launch preview, color sliders and the timeline."
    source: "https://github.com/storytold/filmcraft/blob/5a1dcee991cd920338c7fa9eb81d4581a9d2da61/docs/images/filmcraft-hero.png"
    credit: "FilmCraft contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/filmcraft/blob/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.filmcraft.png
    credit: ArtCraft contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/storytold/filmcraft/blob/5a1dcee991cd920338c7fa9eb81d4581a9d2da61/docs/images/filmcraft-hero.png"
    credit: "FilmCraft contributors"
    license: "MIT OR Apache-2.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

FilmCraft edits video on a multitrack timeline. You mark In and Out points in the Source monitor, drop the range onto the patched tracks, then trim, grade, mix and export. The panels, workspaces and shortcuts follow Adobe Premiere Pro, so a Premiere editor finds the Source and Program monitors, bins and Effect Controls where expected.

That resemblance is a clean-room rebuild from public documentation, with no Adobe code. In practice FilmCraft cannot open `.prproj` project files. Sequences cross over as FCP 7 XML, AAF or OpenTimelineIO instead, and FCPXML import brings timelines in from Final Cut Pro. Like DaVinci Resolve, it keeps editing and color grading in one app, but it hosts no VST3, Audio Unit or OpenFX plug-ins.

- Ripple, roll, slip, slide and rate-stretch tools, with a trim monitor and trimming during playback.
- A color panel with curves, color wheels, HSL keying and a vignette, next to a waveform and vectorscope.
- More than 90 video effects and about 30 transitions, keyframed with Bezier, hold and ease curves.
- Track and clip mixers with sends, live automation and loudness meters to EBU R128.
- Caption tracks that import and export SRT, WebVTT and SCC.

There is no FFmpeg inside. The H.264, HEVC, ProRes and AAC codecs are written in Rust for this app. Export writes H.264 MP4, ProRes 422 HQ, DNxHR, PNG sequences and animated GIF, and H.265 goes through the Mac's VideoToolbox encoder. Every action is also a command that a script or an AI agent can call through the command-line tool or an MCP server.

FilmCraft is alpha software. Color grading and export rendering still run on the CPU, so heavy camera footage plays back slowly. Version 0.21.0 is a universal build for Apple silicon and Intel Macs running macOS 11 or later, signed and notarized.

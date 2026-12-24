---
name: "Acid Cam"
summary: "Turns webcam feeds or video files into glitch art by stacking distortion filters and sending output to files or Syphon."
category: "Media"
tags:
  - video
  - visual-effects
repository: https://github.com/lostjared/Acid.Cam.v2.OSX
website: https://github.com/lostjared/Acid.Cam.v2.OSX
license: "BSD-2-Clause"
licenseUrl: https://github.com/lostjared/Acid.Cam.v2.OSX/blob/master/LICENSE
download: https://github.com/lostjared/Acid.Cam.v2.OSX/releases/latest
maintenance: "unmaintained"
maintenanceNote: "No release since February 2023 and no change to the code since February 2024."
macos: "10.13"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/lostjared/Acid.Cam.v2.OSX
  - https://github.com/lostjared/Acid.Cam.v2.OSX/blob/master/LICENSE
  - https://github.com/lostjared/Acid.Cam.v2.OSX/releases/latest
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/lostjared/Acid.Cam.v2.OSX/master/image.iconset/icon_512x512.png
    credit: "Jared Bruni"
    license: "BSD-2-Clause repository asset; name and icon retained by Jared Bruni"
---

Pick a webcam or video file in the start window, then layer distortion filters over it to make glitch art. Playback can loop. You can resize while keeping the aspect ratio, or stretch the frame.

Output records to MPEG-4 or H.264, or goes to other apps through Syphon at a chosen resolution. Acid Cam works with an Elgato Camlink 4K, so any HDMI device can act as a webcam source, and it can be paired with OBS for live streams.

- Custom Filter Window: Chain filters in order, toggle steps, save setups, reuse named lists, or nest subfilters. Pick a writable output directory first.
- Activity Log: Fade between filters, invert colors, shift or reorder RGB channels, apply color maps, and view allocated frames (manual release is in the app menu).
- Image and Chroma Key Windows: Blend images (cycled, random, or shuffled) or a second video, and set color ranges and tolerance for chroma-key filters.
- Preferences: Set movement speed, cycle delay, threads, blend percentage, and an optional ffmpeg path.

Acid Cam needs macOS 10.13 or later and at least 8 GB of RAM for 1080p video, with more advised for 4K up to 2160p. Live webcam use works best at lower resolutions, and video files are the main use. Filters labeled 640, 720, or 1080 need extra frames or RAM, and the app quits when memory runs out. Output bitrates run very high and may need recompression in ffmpeg, Handbrake, or Final Cut Pro X for standard players.

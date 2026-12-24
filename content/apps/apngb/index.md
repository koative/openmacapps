---
name: "APNGb"
summary: "macOS app that builds animated PNG files from image frames and splits APNG files back into individual frames."
category: "Media"
tags:
  - animation
  - png
  - image-tools
repository: "https://github.com/shgodoroja/APNGb"
website: "https://github.com/shgodoroja/APNGb"
license: "MIT AND Zlib"
licenseUrl: "https://github.com/shgodoroja/APNGb/blob/master/LICENSE"
download: "https://github.com/shgodoroja/APNGb/releases/latest"
macos: "10.11"
arch: intel
notarized: false
freeDownload: true
maintenance: unmaintained
maintenanceNote: "No release since November 2017."
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/shgodoroja/APNGb"
  - "https://github.com/shgodoroja/APNGb/blob/master/LICENSE"
  - "https://github.com/shgodoroja/APNGb/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/shgodoroja/APNGb/releases/download/v2.0.1/APNGb-v2.0.1.app.zip"
    credit: "Stefan Godoroja"
    license: "MIT; upstream app icon, trademarks retained"
---

Turn a sequence of PNG images into an animated PNG, or break an APNG file back into separate frames. APNGb wraps two executables by Max Stepin, APNG Assembler and APNG Disassembler, in a macOS interface. When you build an animation, you can adjust the frame delay for every frame or only the ones you select, then check the result with playback options.

The main catch is age and platform support. APNGb is an Intel-only build that runs on macOS 10.11 or later, and the last release shipped in November 2017. Repository activity stopped in November 2019. The download is signed with a Developer ID certificate but not notarized, so macOS makes you approve the first launch in System Settings.

To keep output files small, the assembler applies inter-frame alpha-blend and dispose operations, trimmed subframes, dirty transparency, and color type or palette tuning. You can pick zlib, 7zip, or Zopfli compression. The resulting animations keep 24-bit color and 8-bit transparency while remaining compatible with static PNG viewers.

When splitting a file, the disassembler parses its APNG chunks, remuxes them into static PNG data, and decodes them with unpatched libpng. After processing blend and dispose operations, it outputs full-size 32 bpp frames. APNGb itself uses the MIT License, while the bundled assembler and disassembler ship under the zlib/libpng license.

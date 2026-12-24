---
name: "OpenScreen"
summary: "Records your screen and turns the capture into a polished demo video with zooms, backgrounds, captions and cursor effects."
category: "Media"
tags:
  - screen-recording
  - video-editing
  - cross-platform
  - screen-recorder
alternativeTo:
  - screenflow
  - camtasia
  - screen-studio
repository: https://github.com/getopenscreen/openscreen
website: https://getopenscreen.com
license: MIT
licenseUrl: https://github.com/getopenscreen/openscreen/blob/main/LICENSE
download: https://github.com/getopenscreen/openscreen/releases
arch: both
notarized: true
homebrew: "openscreen"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/getopenscreen/openscreen
  - https://github.com/getopenscreen/openscreen/blob/main/LICENSE
  - https://github.com/getopenscreen/openscreen/releases
  - https://github.com/siddharthvaddem/openscreen
  - https://getopenscreen.com
  - https://github.com/getopenscreen/openscreen/releases/tag/v2.5.0
  - https://github.com/getopenscreen/openscreen/blob/main/README.md
  - https://formulae.brew.sh/cask/openscreen
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/getopenscreen/openscreen/main/icons/icons/png/256x256.png
    credit: "Siddharth Vaddem and OpenScreen contributors"
    license: "MIT repository asset; OpenScreen name and icon retained by the project"
---

OpenScreen records a window or the whole screen. Stop, and the take opens in an editor built for product demos and walkthroughs, where the microphone, system audio and optional webcam overlay you captured can be arranged into something ready to share.

In the editor you can:

- add zooms by hand or let them follow the cursor
- resize and smooth the cursor, with click effects
- generate captions on the Mac, with no upload, and cut the video by editing the transcript
- trim, crop, change speed per segment and add text or arrow annotations
- set a wallpaper or gradient background and export MP4 or GIF

An AI assistant can apply edits you describe in chat. It is off until you enter your own key for a provider such as Claude, OpenAI or Gemini, and that provider may charge you. A command-line interface and an MCP server let coding agents record and render without the windows.

Screen Studio defined this kind of tool, and OpenScreen is the open-source take on it, free for personal and commercial work. Siddharth Vaddem created it, then archived the original repository after version 1.5.0; development continues here.

It needs macOS 13 or later. Grant Screen Recording and Accessibility first. Stable release 2.5.0 has signed, notarized downloads for Apple silicon and Intel. A 3.0 native preview for testers is Apple silicon only, so back up projects before trying it.

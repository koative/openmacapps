---
name: "YummyOrange"
summary: "Converts, compresses, trims or edits the file you are dragging when you drop it on a wheel of actions that a key opens."
category: "Utilities"
tags:
  - conversion
  - drag-and-drop
  - menu-bar
  - pdf
  - compression
  - yt-dlp
alternativeTo:
  - permute
repository: "https://github.com/furqan4545/yummyorange"
website: "https://yummyorange.com"
license: "MIT"
licenseUrl: "https://github.com/furqan4545/yummyorange/blob/main/LICENSE"
download: "https://github.com/furqan4545/yummyorange/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/furqan4545/yummyorange"
  - "https://github.com/furqan4545/yummyorange/blob/main/LICENSE"
  - "https://github.com/furqan4545/yummyorange/blob/main/AGENTS.md"
  - "https://github.com/furqan4545/yummyorange/releases/tag/v1.0.14"
  - "https://yummyorange.com"
  - "https://software.charliemonroe.net/permute/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/furqan4545/yummyorange/blob/main/Design/app-icon/AppIcon-1024.png
    credit: Epoxlab LLC
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

YummyOrange works in the middle of a drag. Pick up a file, press a modifier key, and a wheel of actions opens under the pointer. Shift shows conversion targets, Command shows tools and Option shows actions. Drop the file on a petal and the result appears as a new file next to the original, which stays untouched. Permute takes files into its own window and queue; YummyOrange acts during the drag itself and adds PDF and screenshot tools.

Conversions cover photos, audio, video and documents. A HEIC becomes a JPG, a video becomes an MP3, and a PDF becomes a Word file. Images and PDFs are read with Apple's frameworks, audio and video go through ffmpeg, and the document formats use the app's own code. The tools include:

- PDF compression, page organizing and an editor that changes a line of text in place;
- trimming, splitting, merging and speed changes for audio and video;
- crop, redact, annotate and background padding for screenshots;
- saving a video from a link dragged out of the browser, using yt-dlp fetched on first use.

New files can hang on a string under the notch until you drag them somewhere. Everything runs on the Mac without an account. The same commands work from the command line.

YummyOrange needs macOS 13 or later, and version 1.0.14 is built for Apple silicon only. It is signed, notarized and about 5 MB to download.

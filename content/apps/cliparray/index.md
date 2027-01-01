---
name: "ClipArray"
summary: "Turns videos into contact-sheet grids of automatic or manual frames, exported locally as PNG, JPG, or WebP."
category: "Media"
tags:
  - video
  - images
  - local-first
  - privacy
repository: "https://github.com/ixiehao/ClipArray"
website: "https://ixiehao.github.io/ClipArray/"
license: "MIT"
licenseUrl: "https://github.com/ixiehao/ClipArray/blob/main/LICENSE"
download: "https://github.com/ixiehao/ClipArray/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2027-01-02"
icon: "./assets/icon.png"
sources:
  - "https://github.com/ixiehao/ClipArray"
  - "https://github.com/ixiehao/ClipArray/blob/main/LICENSE"
  - "https://github.com/ixiehao/ClipArray/releases"
  - "https://github.com/ixiehao/ClipArray/releases/tag/v0.2.30"
  - "https://ixiehao.github.io/ClipArray/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/ixiehao/ClipArray/main/Sources/ShotMapApp/Resources/AppIcon.png"
    credit: "ClipArray contributors"
    license: "MIT; upstream app icon, trademarks retained"
  - path: "./assets/frame-editor.webp"
    source: "https://github.com/ixiehao/ClipArray/blob/7f36678e178de231d00007869c299b36ea15e4c6/website/assets/manual-en-1280.webp"
    credit: "ClipArray contributors; film Tears of Steel © Blender Foundation"
    license: "MIT; film frames CC-BY-3.0"
screenshots:
  - src: "./assets/frame-editor.webp"
    alt: "The frame editor of ClipArray, with a video preview, a timeline and nine chosen frames from the film Tears of Steel."
    source: "https://github.com/ixiehao/ClipArray/blob/7f36678e178de231d00007869c299b36ea15e4c6/website/assets/manual-en-1280.webp"
    credit: "ClipArray contributors; film Tears of Steel © Blender Foundation"
---

Drop one video or a batch of clips into the queue to build contact sheets without playing every file. Smart Select picks clear, varied frames and tries to avoid black, blurry, or near-duplicate shots. Scroll over the video preview or timeline filmstrip to swap any frame, while Smart Select keeps your manual picks and fills the rest. Hold Option for finer steps. You can pick 3 x 3 to 8 x 8 grids, aspect ratio, image width, and background color, and sheets export as PNG, JPG, or WebP beside the original with optional filenames and timecodes.

ClipArray was called ShotMap until the end of 2026, and older downloads still carry that name. The current release is signed with a Developer ID and notarized by Apple. It requires macOS 13 or later and ships separate Apple silicon and Intel DMGs with SHA-256 checksums. It reads MP4, MOV, MPEG, and other video formats supported by macOS, without needing FFmpeg, Python, or Electron.

The interface comes in seven languages, switchable from the Language menu without losing your queue, and follows Light, Dark, or System appearance. Batch jobs show progress previews and can pause after the current video. All video processing stays on your Mac with no account, tracking, or cloud uploads. The optional update check reads only public GitHub release metadata and sends no video or usage data.

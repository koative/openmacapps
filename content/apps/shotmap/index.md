---
name: "ShotMap"
summary: "Turns videos into contact-sheet grids of automatic or manual frames, exported locally as PNG, JPG, or WebP."
category: "Media"
tags:
  - video
  - images
  - local-first
  - privacy
repository: "https://github.com/ixiehao/ShotMap"
website: "https://ixiehao.github.io/ShotMap/"
license: "MIT"
licenseUrl: "https://github.com/ixiehao/ShotMap/blob/main/LICENSE"
download: "https://github.com/ixiehao/ShotMap/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/ixiehao/ShotMap"
  - "https://github.com/ixiehao/ShotMap/blob/main/LICENSE"
  - "https://github.com/ixiehao/ShotMap/releases"
  - "https://github.com/ixiehao/ShotMap/releases/tag/v0.2.20"
  - "https://ixiehao.github.io/ShotMap/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/ixiehao/ShotMap/main/Sources/ShotMapApp/Resources/AppIcon.png"
    credit: "ShotMap contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Drop one video or a batch of clips into the queue to build contact sheets without playing every file. Smart Select picks clear, varied frames and tries to avoid black, blurry, or near-duplicate shots. Scroll over the video preview or timeline filmstrip to swap any frame, while Smart Select keeps your manual picks and fills the rest. Hold Option for finer steps. You can pick 3 x 3 to 8 x 8 grids, aspect ratio, image width, and background color, and sheets export as PNG, JPG, or WebP beside the original with optional filenames and timecodes.

ShotMap is ad-hoc signed and not Apple-notarized, so the first launch requires Control-clicking the app in Applications and choosing Open twice. It requires macOS 13 or later and ships separate Apple silicon and Intel DMGs with SHA-256 checksums. It reads MP4, MOV, MPEG, and other video formats supported by macOS, without needing FFmpeg, Python, or Electron.

The interface comes in seven languages, switchable from the Language menu without losing your queue, and follows Light, Dark, or System appearance. Batch jobs show progress previews. Batch jobs can pause after the current video. All video processing stays on your Mac with no account, tracking, or cloud uploads. The optional update check reads only public GitHub release metadata and sends no video or usage data.

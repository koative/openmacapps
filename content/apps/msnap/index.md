---
name: "mSNAP"
summary: "Steps through a video frame by frame, exports stills, and upscales them with an AI model that runs on your Mac."
category: "Media"
tags: ["video", "frame-grab", "upscale", "coreml", "gif"]
repository: "https://github.com/starbudweiser/mSNAP"
website: "https://starbudweiser.github.io/wshowcase/#mSNAP"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mSNAP/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mSNAP/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
sources: ["https://github.com/starbudweiser/mSNAP", "https://github.com/starbudweiser/mSNAP/blob/main/LICENSE", "https://github.com/starbudweiser/mSNAP/releases/tag/v1.0.2", "https://github.com/starbudweiser/mSNAP/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mSNAP window in dark mode showing a cartoon rabbit eating an apple in a meadow, with capture format and Ultra HD upscaling options on the right and the frame timeline below.", "source": "https://github.com/starbudweiser/mSNAP/blob/main/docs/screenshot.png", "credit": "mSNAP authors; frame from Big Buck Bunny (c) Blender Foundation"}]
assets:
  - path: ./assets/icon.png
    source: https://github.com/starbudweiser/mSNAP/releases/download/v1.0.2/mSNAP-1.0.2.zip
    credit: mSNAP authors
    license: MIT; upstream app icon, trademarks retained
  - path: ./assets/screenshot.png
    source: https://github.com/starbudweiser/mSNAP/blob/main/docs/screenshot.png
    credit: "mSNAP authors; frame from Big Buck Bunny (c) Blender Foundation"
    license: "App UI: MIT; Big Buck Bunny artwork: CC-BY-3.0, (c) 2008 Blender Foundation, www.bigbuckbunny.org"
icon: ./assets/icon.png
---

mSNAP grabs a still from a video. Open a file from the Finder, your Photos library or an HTTP link, step to the frame you want, one frame or one second at a time, and save it.

Stills save as PNG, JPEG, HEIF or TIFF, and carry the EXIF date, IPTC date and GPS position when the video has them. You can also upscale a frame 2× or 4× with a CoreML model that runs on the Apple Neural Engine and GPU, or sharpen it at its original size. There is no denoising pass, so skin and hair keep their texture. A draggable divider compares before and after.

- Rotate and flip without re-encoding the video.
- Set an In and an Out point, then extract one frame every N seconds.
- Export the same range as an animated GIF or a looping MP4.
- Choose between three layouts and the light sand or dark theme.
- Use it in English, French, Italian or Spanish.

Philip Hofmann made the upscaling models, which are under CC BY 4.0. The app is inspired by SnapMotion and has no tie to its author. A daily check of GitHub releases verifies the signature before updating, and a setting can install updates automatically. The release needs macOS 14 on a Mac with Apple silicon and is notarized.

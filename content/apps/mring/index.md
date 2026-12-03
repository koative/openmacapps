---
name: "mRING"
summary: "Opens a radial wheel on right-click in Finder to convert images, RAW photos, videos and audio files in place."
category: "Utilities"
tags: ["converter", "finder", "right-click", "images", "raw", "video", "audio"]
repository: "https://github.com/starbudweiser/mRING"
website: "https://starbudweiser.github.io/wshowcase/#mRING"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mRING/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mRING/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
sources: ["https://github.com/starbudweiser/mRING", "https://github.com/starbudweiser/mRING/blob/main/LICENSE", "https://github.com/starbudweiser/mRING/releases/tag/v1.1.0", "https://github.com/starbudweiser/mRING/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mRING window in dark mode, with the sidebar, wheel packs and recipes, and a preview of the radial wheel with JPG, WEBP, AVIF, PNG, HEIC and PDF slices.", "source": "https://github.com/starbudweiser/mRING/blob/main/docs/screenshot.png", "credit": "mRING authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mRING/blob/main/docs/screenshot.png", "credit": "mRING authors", "license": "MIT (mRING repository)"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mRING/releases/download/v1.1.0/mRING.zip", "credit": "mRING authors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

mRING opens a radial wheel under the pointer when you right-click a media file in Finder or on the Desktop. The slice you pick converts the file or opens a tool. It recognizes images, RAW photos, videos and audio files, alone or as a selection of one type. On any other file, a folder or a mixed selection, the usual macOS menu appears, and holding Command forces that menu at any time.

The wheel has three layers, Convert, Tools and Actions. You switch between them with a right-click, or with Tab and the keys 1 to 3.

- Images go through ImageIO, CoreImage and Vision: JPG, PNG, WEBP, AVIF, HEIC, 16-bit TIFF, PDF, OCR and removal of EXIF and GPS data.
- RAW photos convert to DNG without loss, which needs Adobe DNG Converter installed.
- Video uses VideoToolbox for H.264, HEVC and ProRes, and also makes AV1, WEBM and GIF files, HDR to SDR conversions and image sequences from EXR or DPX frames.
- Audio converts to MP3, M4A, FLAC, OPUS, AIFF and WAV, with loudness normalization, fades and noise reduction.

The Tools layer opens small floating windows under the pointer. They remove a background with an RMBG-1.4 model that is downloaded once (about 40 MB) and runs on your Mac. Other windows crop, add a gradient frame, annotate, adjust light, blur faces and trim a video without re-encoding.

Actions cover a clean ZIP, AirDrop, copying the path or the file, and moving it to a folder. A Gofile upload warns you before anything leaves your Mac. Some formats need ffmpeg, which you install yourself.

The release requires macOS 14 on an Apple silicon Mac and is notarized. It is inspired by ROSACE and not affiliated with its authors. The interface is in French, English, Spanish and Italian.

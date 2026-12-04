---
name: "flipfile"
summary: "Converts, compresses, upscales and transcribes files you drag onto a glass circle that sits on the desktop."
category: "Utilities"
tags:
  - conversion
  - image-converter
  - video-converter
  - transcription
  - image-upscaling
  - cross-platform
repository: https://github.com/wcksnrdn/flipfile
website: https://flipfile.satria.cloud
license: "MIT"
licenseUrl: https://github.com/wcksnrdn/flipfile/blob/main/LICENSE
download: https://github.com/wcksnrdn/flipfile/releases/latest
arch: both
notarized: false
freeDownload: true
homebrew: "wcksnrdn/tap/flipfile"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/wcksnrdn/flipfile", "https://github.com/wcksnrdn/flipfile/blob/main/LICENSE", "https://github.com/wcksnrdn/flipfile/blob/main/README.md", "https://github.com/wcksnrdn/flipfile/releases/tag/v0.13.0", "https://github.com/wcksnrdn/flipfile/blob/main/src-tauri/tauri.conf.json", "https://github.com/wcksnrdn/homebrew-tap/blob/main/Casks/flipfile.rb"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/wcksnrdn/flipfile/blob/main/src-tauri/icons/icon.png
    credit: flipfile contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

flipfile converts a file when you drag it onto a round glass widget on the desktop. A ring of rooms opens around the circle: Photo, Office, Video and Music. Point toward a room, then toward a format, and let go; the result lands next to the original.

The rings cover more than format changes.

- Photos go to and from HEIC, AVIF, WebP, TIFF, EXR and a dozen other formats, and can be compressed to a target size, cleared of EXIF data or given a removed background.
- Word, Excel and PowerPoint files become PDFs without Office installed, and a scan can be turned back into an editable Word file by OCR.
- Videos convert between MP4, MOV, WebM and MKV, shrink to 1080p or 720p, lose their sound or give up the audio track.
- Recordings become SRT or VTT subtitles or a text transcript through Whisper, up to five hours long.
- Upscale enlarges photos two or four times with Real-ESRGAN models, and a separate mode retypes the words in screenshots.

Holding Option while dragging swaps the formats for compression levels and size presets. On Macs with Apple Intelligence an AI slice summarises a document or recording on the device.

The download is large. Each 0.13.0 disk image is about 570 MB because the upscaling and transcription models ship inside, and there are separate images for Apple silicon and Intel. The app is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy & Security. Builds for Windows and Linux come from the same code.

---
name: "mKVMP4"
summary: "Converts MKV files to MP4 without re-encoding the video, in a queue that takes whole folders."
category: "Media"
tags: ["mkv", "mp4", "video", "ffmpeg", "lossless"]
repository: "https://github.com/starbudweiser/mKVMP4"
website: "https://starbudweiser.github.io/wshowcase/#mKVMP4"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mKVMP4/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mKVMP4/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
sources: ["https://github.com/starbudweiser/mKVMP4", "https://github.com/starbudweiser/mKVMP4/blob/main/LICENSE", "https://github.com/starbudweiser/mKVMP4/releases/tag/v1.0.1", "https://github.com/starbudweiser/mKVMP4/blob/main/README.md", "https://github.com/starbudweiser/mKVMP4/blob/main/THIRD_PARTY_LICENSES.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mKVMP4 window in light mode with conversion mode and track options on the left and a queue of nine MKV files, some done, some converting, one failed.", "source": "https://github.com/starbudweiser/mKVMP4/blob/main/docs/screenshot.png", "credit": "mKVMP4 authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mKVMP4/blob/main/docs/screenshot.png", "credit": "mKVMP4 authors", "license": "MIT (mKVMP4 repository)"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mKVMP4/releases/download/v1.0.1/mKVMP4-1.0.1-macOS-arm64.zip", "credit": "mKVMP4 authors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

mKVMP4 converts MKV files to MP4 by copying the video track instead of re-encoding it. Quality matches the source. A large file takes seconds. Drop files or whole folders on the window and start the queue.

- The queue handles hundreds of files, runs up to eight conversions at once, and can pause, resume or stop.
- Fast mode keeps the audio formats MP4 players handle and converts DTS, TrueHD, PCM, FLAC, Vorbis and Opus to AAC. Maximum compatibility converts all audio to AAC, adds a stereo track beside 5.1 tracks and puts the index at the start of the file.
- Text subtitles (SRT, ASS, WebVTT) go inside the MP4 or into .srt files. ASS styling is lost.
- Chapters, languages and file dates are kept. Each file lists what is copied, converted or left out.

Video is never re-encoded. A player that cannot decode the original format will not play the MP4. Picture subtitles (PGS, VobSub) are not included, and the app flags those files. Some players, the PS3 among them, ignore subtitles stored inside an MP4.

Your MKV files are never modified and an existing MP4 is never overwritten. Each MP4 is written as a partial file, and its duration is checked against the source before it gets its final name. Trashing the MKV is off by default.

The app bundles FFmpeg 8.0 and ffprobe, built as LGPL without GPL or nonfree options and without network support. LAME and mpg123 are LGPL, Opus and libvpx are BSD, and their license texts sit in the repository's licenses folder. FFmpeg is a trademark of Fabrice Bellard, and mKVMP4 is not affiliated with that project.

The release is notarized, runs on Apple silicon and needs macOS 14.

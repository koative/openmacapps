---
name: "Panoply"
summary: "Compresses, converts, trims and OCRs PDFs, images, video and audio on your Mac from a command bar or a window."
category: "Utilities"
tags:
  - pdf
  - images
  - video
  - ocr
  - files
  - cross-platform
repository: "https://github.com/anzal1/panoply"
website: "https://panoply.anzalabidi.dev"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/anzal1/panoply/blob/main/LICENSE-MIT"
download: "https://github.com/anzal1/panoply/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/anzal1/panoply"
  - "https://github.com/anzal1/panoply/blob/main/LICENSE-MIT"
  - "https://github.com/anzal1/panoply/blob/main/LICENSE-APACHE"
  - "https://github.com/anzal1/panoply/blob/main/Cargo.toml"
  - "https://github.com/anzal1/panoply/releases/tag/v0.3.0"
  - "https://panoply.anzalabidi.dev"
assets:
  - path: ./assets/icon.png
    source: https://github.com/anzal1/panoply/blob/main/apps/desktop/packaging/macos/Panoply.icns
    credit: Panoply contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Panoply collects about thirty small file jobs into one app that works offline. Press Option-Space anywhere, drop a file on the command bar and pick a tool, or type a plain request such as "make this under 50 kb" and press Return. A regular window lists the same tools for browsing.

- PDF tools merge, split, reorder and compress documents, and convert between PDFs and images.
- Image tools convert, compress, resize and strip metadata. Others remove a background, erase an object or upscale four times.
- An ID photo section makes passport and visa photos and print sheets, and resizes a picture to an exact size in kilobytes for an upload form.
- Video and audio tools convert, trim at keyframes, compress to a target size, extract audio and normalise loudness. They need ffmpeg installed, for example through Homebrew.
- OCR copies text out of a picture or makes a scanned PDF searchable, using Apple's Vision framework on the Mac.

Results are always written as new files next to the original, and Undo moves them to the Trash. Every tool is also available as a `panoply` command for scripts and coding agents.

The app is a beta at version 0.3.0, written in Rust under your choice of the MIT or Apache 2.0 license. Separate disk images exist for Apple silicon and Intel, with macOS 14 or later listed in the bundle. They are not signed or notarized, so you allow the first launch under Privacy & Security. Windows and Linux builds are also published.

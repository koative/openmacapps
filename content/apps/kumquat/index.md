---
name: "Kumquat"
summary: "Converts images, PDFs, documents, video and audio when you tap Shift mid-drag and drop the file on a ring of formats."
category: "Utilities"
tags:
  - conversion
  - drag-and-drop
  - images
  - pdf
  - menu-bar
alternativeTo:
  - permute
repository: "https://github.com/iandifilippo/Kumquat"
website: "https://iandifilippo.github.io/Kumquat/"
license: "MIT"
licenseUrl: "https://github.com/iandifilippo/Kumquat/blob/main/LICENSE"
download: "https://github.com/iandifilippo/Kumquat/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/iandifilippo/Kumquat"
  - "https://github.com/iandifilippo/Kumquat/blob/main/LICENSE"
  - "https://github.com/iandifilippo/Kumquat/releases/tag/v1.0.4"
  - "https://iandifilippo.github.io/Kumquat/"
  - "https://software.charliemonroe.net/permute/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/iandifilippo/Kumquat/releases/download/v1.0.4/Kumquat-1.0.4.dmg
    credit: Kumquat contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Kumquat turns a file drag into a conversion. Start dragging a file in Finder, tap Shift without letting go, and a ring of target formats opens under the pointer. Drop the file on a slice and the converted copy appears next to the original, which stays untouched. A notification reports the result, with Show in Finder, Open and Undo. Permute converts files you drop into a queue in its window, whereas Kumquat works mid-drag and never opens one.

Tap Shift again mid-drag to swap the formats for tools. Images can be compressed, resized, cropped or given a background, and an on-device model removes backgrounds from photos. PDFs can be merged, split, rotated, password-protected or run through OCR.

- Images convert between HEIC, JPG, PNG, AVIF, TIFF, GIF, ICNS and more, or into one PDF.
- PDFs become images, text, Word files or EPUB, and documents, e-books and spreadsheets convert among their usual formats.
- Video converts to MP4, MOV, GIF or extracted audio, and audio to M4A, WAV, AIFF or FLAC.
- ZIP, RAR, 7Z and tar archives extract, and folders zip.

Some formats need free tools you install yourself: FFmpeg for WebM, MKV and MP3, the WebP encoder, Ghostscript for smaller PDFs, and LibreOffice for Office and iWork files. Kumquat never downloads them. The same jobs are also reachable from a Control-Option-K shortcut, the Services menu, watch folders and a `kumquat` command.

Version 1.0.4 is a Universal app for macOS 14 or later. It is ad-hoc signed, not notarized, so the first launch from the disk image needs Open Anyway in Privacy & Security. The interface comes in nine languages, including English, Spanish, Japanese and Simplified Chinese.

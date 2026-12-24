---
name: "Pixtamer"
summary: "Batch-converts, compresses, resizes, and renames images into JPEG, PNG, WebP, and AVIF on your Mac."
category: "Utilities"
tags:
  - images
  - batch-processing
  - privacy
repository: "https://github.com/heysidhant/pixtamer"
website: "https://sidhantsinha.com/apps/pixtamer"
license: "MIT"
licenseUrl: "https://github.com/heysidhant/pixtamer/blob/main/LICENSE"
download: "https://github.com/heysidhant/pixtamer/releases/latest"
arch: both
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/heysidhant/pixtamer"
  - "https://github.com/heysidhant/pixtamer/blob/main/LICENSE"
  - "https://github.com/heysidhant/pixtamer/releases/latest"
  - "https://sidhantsinha.com/apps/pixtamer"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/heysidhant/pixtamer/HEAD/App/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Sidhant Sinha"
    license: "MIT; upstream app icon, trademarks retained"
---

Drop a folder of oversized photos into Pixtamer to make smaller, web-ready files on your Mac, picking output formats, quality, widths, and file names to save as reusable presets.

- Exports JPEG, PNG, WebP using bundled libwebp, and AVIF if your Mac encoder passes a launch check.
- Resizes images to multiple widths in one pass without upscaling smaller originals.
- Displays actual before-and-after file sizes for every compressed export.
- Keeps source files untouched, avoids overwriting unless you allow it, and isolates bad files so the rest of the batch finishes.
- Flattens JPEG transparency onto white, outputs PNG losslessly only, and strips metadata and color profiles from WebP.

Pixtamer reads common formats that macOS handles, including JPEG, PNG, HEIC, WebP, AVIF, TIFF, BMP, JPEG XL, and the first frame of GIFs. Pixtamer exports 16-bit and HDR sources as 8-bit. RAW and PSD files are rejected. It requires macOS 14 or later on Apple silicon or Intel Macs. AVIF encoding is verified on macOS 27 only, and macOS 14, macOS 15, VoiceOver, and very large batches are not yet verified. The download is signed and notarized by Apple.

Everything runs inside the App Sandbox. Pixtamer needs no account, upload, or network. If you file a bug report, the Help menu can copy diagnostics with versions, format support, and error codes, omitting images and full file paths.

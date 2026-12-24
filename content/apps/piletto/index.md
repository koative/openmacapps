---
name: "Piletto"
summary: "Samples screen colors into local palettes with an eyedropper, image extraction, and HEX, RGB, CMYK, and LAB codes."
category: "Design"
tags:
  - color-picker
  - design
  - palettes
  - eyedropper
  - color
repository: "https://github.com/timurverevkin/Piletto"
website: "https://github.com/timurverevkin/Piletto"
license: "Apache-2.0"
licenseUrl: "https://github.com/timurverevkin/Piletto/blob/main/LICENSE"
download: "https://github.com/timurverevkin/Piletto/releases"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/timurverevkin/Piletto"
  - "https://github.com/timurverevkin/Piletto/blob/main/LICENSE"
  - "https://github.com/timurverevkin/Piletto/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/timurverevkin/Piletto/main/Resources/Icons/AppIcon.icns"
    credit: "Piletto contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Press `⌘⇧C` to sample any pixel on screen, and it drops straight into your active palette with its code ready to copy. You can also sample from the Dock app or the menu bar item.

The main window pairs a sidebar for All, Recent, and named palettes with a swatch grid and an inspector for previews, codes, metadata, and notes. Press `⌘F` to search. You can also extract a palette from a dropped, pasted, or chosen image using local clustering, or pull swatches from the System Color Panel.

- Copy colors as HEX, RGB, HSB, HSL, CMYK, or LAB, with a custom ICC profile for CMYK and a default format in Settings.
- Keep the last sampled color one click away in the menu bar, and turn on Open at Login if you want it ready.
- Point Settings at a local MLX model folder to generate a palette from a word or mood offline.
- Choose English or Russian on first launch.

Piletto requires macOS 14 or later. Its DMG is ad-hoc signed and not notarized, so the first launch may need right-click Open if Gatekeeper asks. Palettes stay offline in `~/Documents/Piletto/library.json` with no API keys or cloud login. Image extraction uses no model, and word-based generation runs on the local MLX model you supply.

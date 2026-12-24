---
name: "Pinta"
summary: "A painting and image editor modelled on Paint.NET, with layers, unlimited undo and live-preview effects."
category: "Design"
tags:
  - image-editor
  - painting
  - drawing
  - cross-platform
alternativeTo:
  - paint-net
  - microsoft-paint
repository: https://github.com/PintaProject/Pinta
website: https://www.pinta-project.com
license: "MIT"
licenseUrl: https://github.com/PintaProject/Pinta/blob/master/license-mit.txt
download: https://www.pinta-project.com/releases/
arch: both
homebrew: "pinta"
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/PintaProject/Pinta
  - https://github.com/PintaProject/Pinta/blob/master/license-mit.txt
  - https://www.pinta-project.com/releases/
  - https://github.com/PintaProject/Pinta/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/PintaProject/Pinta/blob/master/installer/macos/pinta.icns
    credit: "Pinta contributors"
    license: "MIT; upstream project asset, trademarks retained"
---

When you need quick edits without launching a full photo suite, open an image in Pinta to draw with brushes, crop, resize, rotate, and work in layers. You also get selections, a magic wand, a clone stamp, a gradient tool, text, and unlimited undo. Adjustments and effects like Levels show a live preview as you tweak their settings.

Because Pinta uses GTK instead of native Mac controls, its interface looks and behaves differently from typical macOS apps. The project ships separate disk images for Apple silicon and Intel Macs. If you prefer to build from source, you must install .NET 10 and GTK4 via Homebrew and set DYLD_LIBRARY_PATH to your Homebrew lib folder.

Pinta is a GTK clone of Paint.NET that runs on macOS and Linux alongside Windows. The release downloads include SHA-512 checksums and a GPG signature if you want to verify the archive.

The developer states that Pinta does not transfer information to other networked systems unless you specifically request it. Original code and reused Paint.NET code are licensed under MIT.

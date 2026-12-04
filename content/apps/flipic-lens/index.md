---
name: "Flipic Lens"
summary: "Opens a photo from Finder and pages through its folder with the arrow keys, for rating and culling a shoot without importing."
category: "Media"
tags:
  - photography
  - images
  - image-viewer
  - photo-culling
  - raw
alternativeTo:
  - acdsee
  - photo-mechanic
repository: "https://github.com/xmasdong/flipic"
website: "https://flipic.app"
license: "MIT"
licenseUrl: "https://github.com/xmasdong/flipic/blob/main/LICENSE"
download: "https://github.com/xmasdong/flipic/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "xmasdong/flipic/flipic-lens"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/xmasdong/flipic"
  - "https://github.com/xmasdong/flipic/blob/main/LICENSE"
  - "https://github.com/xmasdong/flipic/releases/tag/v1.0.71"
  - "https://flipic.app"
  - "https://github.com/xmasdong/homebrew-flipic/blob/main/Casks/flipic-lens.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/xmasdong/flipic/releases/download/v1.0.71/Flipic.dmg
    credit: Flipic Lens contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Flipic Lens opens the photo you double-click and lets you page through the rest of its folder with the arrow keys. There is no import and no library: the app reads the folder as it is, so closing it leaves nothing behind.

It is built for culling a shoot. Hold 0 over a detail to see it at 100 percent, then let go to fit the window again. C shows two photos side by side and Shift-C four, with zoom and position kept in sync. Number keys give one to five stars, written as standard XMP that Lightroom, Bridge and Capture One read; RAW files get a sidecar. P marks a keeper with a Finder tag named Flipic, so the photo file stays untouched.

- Shift-Command-K runs Cleanup Mode, which groups similar bursts, exact duplicates, closed eyes and blurry frames on the Mac with Apple's Vision framework.
- A histogram, clipping zebras, focus peaking and the camera's AF point can be laid over the photo.
- RAW and JPEG pairs, sidecars and Live Photo videos move, export and delete together.
- Previews from SD cards, external drives and network shares are cached on the internal disk.

Nothing is deleted until you choose Move to Trash, and Command-Z brings files back. ACDSee Photo Studio also lets you rate and cull without a catalogue import, but on a Mac it adds its own database and editing tools; Flipic Lens keeps to viewing and sorting.

Version 1.0.71 needs macOS 13 or later and runs natively on Apple silicon and Intel. It is signed and notarized, and a Homebrew tap installs it too.

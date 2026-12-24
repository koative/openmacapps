---
name: "Lucid"
summary: "Enhances low-bitrate Chrome and Edge video on Apple silicon using on-device AI upscaling."
category: "Media"
tags:
  - video
  - menu-bar
  - local-ai
  - native
repository: "https://github.com/braedonsaunders/lucid"
website: "https://github.com/braedonsaunders/lucid"
license: "MIT"
licenseUrl: "https://github.com/braedonsaunders/lucid/blob/main/LICENSE"
download: "https://github.com/braedonsaunders/lucid/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/braedonsaunders/lucid"
  - "https://github.com/braedonsaunders/lucid/blob/main/LICENSE"
  - "https://github.com/braedonsaunders/lucid/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/braedonsaunders/lucid/main/Lucid/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Braedon Saunders"
    license: "MIT; upstream app icon, trademarks retained"
---

When a compressed stream looks blocky on a Retina display, Lucid sharpens it in place inside Chrome or Edge. It uses on-device AI to rebuild detail at 2x resolution and soften compression artifacts while you watch, even in fullscreen. You open the controls from its menu bar icon to switch picture presets, adjust the image, hold a comparison button to view the original, or launch at login.

Lucid requires an Apple silicon Mac running macOS 26 or later. The app is Developer ID signed and notarized by Apple. To connect your browser, copy the included BrowserExtension folder somewhere permanent and load it as an unpacked extension in Developer mode. The companion is not in browser stores yet.

- Picks a model size your Mac can keep up with automatically.
- Follows the focused playing window when two tabs play video at once.
- Reports enhancement in the menu bar only after processed frames actually draw.
- Works in Incognito only after you enable Allow in Incognito in the companion details.

Lucid enhances only enlarged, unprotected SDR video from 144p through 720p within your Mac's performance budget. HDR, DRM-protected streams, and 1080p-or-higher video are skipped, and website compatibility varies. Safari support must be built from source. All processing runs locally with no cloud service or account required.

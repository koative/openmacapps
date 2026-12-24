---
name: "PaperScreen"
summary: "Overlays a click-through grain texture on every display, with optional paper-tone and warm-light effects."
category: "Utilities"
tags:
  - display
  - accessibility
  - menu-bar
  - customization
repository: "https://github.com/Bearbobs/PaperScreen"
website: "https://github.com/Bearbobs/PaperScreen"
license: "MIT"
licenseUrl: "https://github.com/Bearbobs/PaperScreen/blob/main/LICENSE"
download: "https://github.com/Bearbobs/PaperScreen/releases/latest"
macos: "15"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Bearbobs/PaperScreen"
  - "https://github.com/Bearbobs/PaperScreen/blob/main/LICENSE"
  - "https://github.com/Bearbobs/PaperScreen/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Bearbobs/PaperScreen/main/PaperScreen/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Anuj Kapoor"
    license: "MIT (repository); upstream app icon, trademarks retained"
---

Tone down harsh glare on a glossy Mac screen by placing a faint, click-through texture above every open window. PaperScreen runs from the menu bar across every connected display, leaves pointers and clicks untouched, and repeats its grain at a fixed point size across Retina and non-Retina screens.

- Adjust opacity, grain size, and sharpness for the base paper texture, which stays active in every mode.
- Leave the effect on Default for the original texture, tint, and blend mode with no extra color effect.
- Switch to Color E-paper (beta) for subtle dimming, a paper tone, and fine fibers or grain.
- Choose Soft Light (beta) for a warm tint in Natural, Warm, or Deep Amber scenes with intensity from 0% to 100%.
- Exclude specific apps in Settings, or choose Disable PaperScreen to remove the overlay completely.

Settings persist between launches, and changing modes preserves your base texture and slider adjustments. PaperScreen requires macOS 15 or later.

Because the app is not signed with a Developer ID or notarized, Gatekeeper blocks the first launch with a security warning or a damaged-app message. Allow it under System Settings, Privacy & Security, or clear the quarantine attribute with `xattr -cr /Applications/PaperScreen.app`.

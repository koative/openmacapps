---
name: "WandelBar"
summary: "Changes the macOS Tahoe menu bar background with blur, tint, textures and separate settings for each Space."
category: "Utilities"
tags:
  - menu-bar
  - customization
  - display
repository: "https://github.com/alexiosus/WandelBar"
website: "https://github.com/alexiosus/WandelBar"
license: "GPL-3.0-only"
licenseUrl: "https://github.com/alexiosus/WandelBar/blob/master/LICENSE"
download: "https://github.com/alexiosus/WandelBar/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/alexiosus/WandelBar"
  - "https://github.com/alexiosus/WandelBar/blob/master/LICENSE"
  - "https://github.com/alexiosus/WandelBar/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/alexiosus/WandelBar/master/Resources/AppIcon.icns"
    credit: "Alexey Eremeev"
    license: "GPL-3.0-only; upstream app icon, trademarks retained"
---

When macOS Tahoe hides the menu bar background over a busy wallpaper, WandelBar restores contrast by setting a processed copy as your desktop wallpaper. Your original image file is never modified.

- Adjust blur radius, band height, edge fade, and shadows, or add solid and gradient tints with opacity and saturation controls.
- Layer bundled or imported PNG, JPEG, and HEIC textures with blend, layout, position, and strength controls.
- Preview built-in and personal presets on your current wallpaper, search by name or tag, filter favorites, and undo the last change.
- Set one default style or override it per Space, with options to launch at login and leave the lock screen unchanged.
- Export and import preset packages with their textures, or prepare drafts for GitHub Discussions.

Prebuilt releases are notarized and Apple silicon only; Intel builds are not currently provided. Building from source requires Swift 6, and Homebrew installs are also available. It runs on macOS 14 Sonoma or later, though releases before Tahoe cannot hide the system menu bar background. Full-screen Spaces and animated wallpapers stay untouched, and Photos shuffle items render as still frames. Undocumented SkyLight APIs may break after macOS updates, and optional wallpaper cache cleanup stays off by default.

No accounts or analytics are used, and rendering stays local. The optional Community Gallery downloads approved packages from GitHub, which sees normal connection details like your IP address, without uploading your wallpaper or settings.

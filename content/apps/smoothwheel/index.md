---
name: "SmoothWheel"
summary: "Smooths a mouse wheel's notched scrolling while leaving the trackpad alone, with presets, wheel direction and app exclusions."
category: "Utilities"
tags:
  - mouse
  - scrolling
  - smooth-scrolling
  - menu-bar
repository: "https://github.com/AntonMazur/SmoothWheel"
website: "https://smoothwheel.app/"
license: "MIT"
licenseUrl: "https://github.com/AntonMazur/SmoothWheel/blob/main/LICENSE"
download: "https://github.com/AntonMazur/SmoothWheel/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
homebrew: antonmazur/tap/smoothwheel
freeDownload: true
featured: false
added: "2026-11-20"
verified: "2026-12-26"
sources:
  - "https://github.com/AntonMazur/SmoothWheel"
  - "https://github.com/AntonMazur/SmoothWheel/blob/main/LICENSE"
  - "https://github.com/AntonMazur/SmoothWheel/releases/latest"
  - "https://github.com/AntonMazur/SmoothWheel/releases/tag/v0.5.1"
  - "https://smoothwheel.app/privacy.html"
  - "https://github.com/AntonMazur/homebrew-tap/blob/main/Casks/smoothwheel.rb"
  - "https://github.com/AntonMazur/SmoothWheel/blob/main/docs/INSTALL.md"
  - "https://smoothwheel.app/"
screenshots:
  - src: ./assets/scrolling-settings.jpg
    alt: "SmoothWheel's Scrolling tab with smoothing switched on, the Precise, Balanced and Relaxed presets, speed and smoothing sliders, and Reverse direction."
    source: https://github.com/AntonMazur/SmoothWheel/blob/992b694d8f7965c7c4aac361615940df90167b02/docs/screenshots/scrolling-settings.jpg
    credit: SmoothWheel contributors
  - src: ./assets/app-exclusions.jpg
    alt: "SmoothWheel's App exclusions tab, where chosen apps keep their original scrolling."
    source: https://github.com/AntonMazur/SmoothWheel/blob/992b694d8f7965c7c4aac361615940df90167b02/docs/screenshots/app-exclusions.jpg
    credit: SmoothWheel contributors
assets:
  - path: ./assets/scrolling-settings.jpg
    source: https://github.com/AntonMazur/SmoothWheel/blob/992b694d8f7965c7c4aac361615940df90167b02/docs/screenshots/scrolling-settings.jpg
    credit: SmoothWheel contributors
    license: MIT
  - path: ./assets/app-exclusions.jpg
    source: https://github.com/AntonMazur/SmoothWheel/blob/992b694d8f7965c7c4aac361615940df90167b02/docs/screenshots/app-exclusions.jpg
    credit: SmoothWheel contributors
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/AntonMazur/SmoothWheel/blob/992b694d8f7965c7c4aac361615940df90167b02/docs/assets/app-icon.png
    credit: SmoothWheel contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

SmoothWheel turns the stepped scrolling of a regular mouse wheel into a glide. It sits in the menu bar and only reshapes wheel events. Scrolling on a trackpad is continuous already, so it passes through unchanged.

In the Scrolling tab, Precise, Balanced and Relaxed move the page at 1.0×, 1.3× and 1.6× speed. Updating preserves your settings. Select a preset again to pick up its new speed. You can also adjust speed, smoothing and wheel direction, then save the combination under a name. The menu bar lets you switch between saved presets without opening Settings.

After you grant Accessibility access and finish setup, smoothing starts automatically when you open the app. Launch at Login is optional. Hold Option to bypass smoothing for a few turns of the wheel, or press Control-Option-Command-S to pause and resume it. Scrolling with Control or Command held passes through for zoom shortcuts, and apps on the exclusion list keep their usual scrolling.

Mos, already in this catalog, also smooths the wheel and adds button bindings. SmoothWheel does less and leaves trackpad input untouched.

SmoothWheel 0.5.1 targets Apple silicon Macs running macOS 13 or later. The download is ad-hoc signed and isn't notarized, so macOS may ask you to allow the first launch in System Settings.

The developer says that settings and scrolling activity stay on your Mac. Choosing Check for Updates and confirming the request fetches release notes from GitHub.

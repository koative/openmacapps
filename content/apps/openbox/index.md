---
name: "OpenBox"
summary: "Creates, starts, and removes isolated Linux and macOS sandboxes on Apple silicon with desktop sessions for macOS guests."
category: "Developer tools"
tags:
  - virtual-machines
  - sandbox
  - developer-utilities
repository: "https://github.com/jianliang00/open-box"
website: "https://github.com/jianliang00/open-box"
license: "Apache-2.0"
licenseUrl: "https://github.com/jianliang00/open-box/blob/main/LICENSE"
download: "https://github.com/jianliang00/open-box/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/jianliang00/open-box"
  - "https://github.com/jianliang00/open-box/blob/main/LICENSE"
  - "https://github.com/jianliang00/open-box/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/jianliang00/open-box/main/OpenBox/Assets.xcassets/AppIcon.appiconset/icon-mac-512%402x.png"
    credit: "OpenBox contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Before letting an AI agent run commands, edit files, or test an unfamiliar app, spin up a disposable sandbox away from your main Mac. OpenBox gives you a visual interface to create, start, stop, inspect, and remove isolated environments. Each sandbox keeps its files, credentials, and browser state separate from your own setup.

You can pick a ready-made image for your first run or enter your own image reference. For supported macOS guests, enable the desktop GUI during creation to open a desktop session with keyboard, pointer, and graphics support.

- Creates and manages isolated Linux sandboxes from Linux-compatible container images.
- Launches full macOS guest sandboxes when the image and runtime support container-runtime-macos.
- Opens an interactive embedded terminal, currently focused on supported macOS guest sandboxes.
- Stores logs and diagnostics for each sandbox so you can inspect runs after an experiment.

OpenBox requires an Apple silicon Mac running macOS 26 or later, matching Apple's upstream container runtime requirements. Building from source needs Xcode 26 or later. The project sits in the 0.0.x line as early alpha software, and Linux desktop sessions remain a future area. Release DMGs are signed and notarized, and the app embeds a pinned fork of Apple's container package.

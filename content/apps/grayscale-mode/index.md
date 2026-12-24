---
name: "Grayscale Mode"
summary: "Toggles the macOS grayscale filter from the menu bar or a shortcut, with exceptions for chosen apps."
category: "Utilities"
tags: ["menu-bar", "accessibility", "focus"]
repository: "https://github.com/rkbhochalya/grayscale-mode"
website: "https://github.com/rkbhochalya/grayscale-mode"
license: "MIT"
licenseUrl: "https://github.com/rkbhochalya/grayscale-mode/blob/master/LICENSE"
download: "https://github.com/rkbhochalya/grayscale-mode/releases"
macos: "10.14"
arch: intel
notarized: true
freeDownload: true
featured: false
added: "2026-10-17"
verified: "2026-12-24"
maintenance: "unmaintained"
maintenanceNote: "No release since April 2020."
sources: ["https://github.com/rkbhochalya/grayscale-mode", "https://github.com/rkbhochalya/grayscale-mode/blob/master/LICENSE", "https://github.com/rkbhochalya/grayscale-mode/releases", "https://raw.githubusercontent.com/rkbhochalya/grayscale-mode/master/README.md", "https://github.com/rkbhochalya/grayscale-mode/releases/tag/v2.1.0", "https://github.com/rkbhochalya/grayscale-mode/commits/master"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/rkbhochalya/grayscale-mode/master/GrayscaleMode/Assets.xcassets/AppIcon.appiconset/Logo%20Circles_256pt%401x.png", "credit": "Rajendra Kumar Bhochalya", "license": "Copyright Rajendra Kumar Bhochalya; the README excludes images from the MIT code license"}]
screenshots: []
---

Press Option-Command-G to switch your display to grayscale and back, or toggle it from the menu bar on any screen. Grayscale Mode lets you remap that global shortcut and choose specific apps where grayscale stays disabled. It also includes an option named Enable on right-click.

Activity stopped several years ago: the latest release came out in April 2020, and the last push to the repository was in September 2021. Updating from an older version resets the Enable on right-click setting because its UserDefaults key was renamed.

It requires macOS 10.14 and targets Intel Macs, shipping as a disk image on GitHub releases. Under the hood, it pulls in LaunchAtLogin, Defaults, and MASShortcut. The source code uses the MIT license, though the README excludes images and other assets and forbids reusing, modifying, or distributing them. Releases are signed with a Developer ID and notarized. It is an Intel build, which Apple silicon Macs run through Rosetta 2.

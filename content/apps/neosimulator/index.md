---
name: "NeoSimulator"
summary: "Opens Xcode's iPhone, iPad, Watch, TV and Vision Pro simulators in its own windows, with an inspector and service controls."
category: "Developer tools"
tags:
  - xcode
  - simulators
  - ios
  - developer-utilities
repository: "https://github.com/lynns-lab/NeoSimulator"
website: "https://github.com/lynns-lab/NeoSimulator"
license: "MIT"
licenseUrl: "https://github.com/lynns-lab/NeoSimulator/blob/main/LICENSE"
download: "https://github.com/lynns-lab/NeoSimulator/releases/latest"
macos: "26.4"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/lynns-lab/NeoSimulator"
  - "https://github.com/lynns-lab/NeoSimulator/blob/main/LICENSE"
  - "https://github.com/lynns-lab/NeoSimulator/releases/tag/v0.10.3"
  - "https://github.com/lynns-lab/NeoSimulator/blob/main/Documentation/NeoSimulator.docc/Architecture.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/lynns-lab/NeoSimulator/releases/download/v0.10.3/NeoSimulator_0.10.3.dmg
    credit: NeoSimulator contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

NeoSimulator shows the simulators that Xcode installs, for iPhone, iPad, Apple Watch, Apple TV and Apple Vision Pro, and lets you drive them with the pointer and keyboard. Pick a device in its browser and the screen opens in a tab, a separate window or a small compact window; the same device can be open in two of them at once.

- An inspector beside each device changes appearance, Reduce Motion, color filters, text size, the simulated location and sound.
- Service profiles switch off simulator background services you do not need. The built-in Minimal profile keeps only the required ones, and you can duplicate it, edit it and export it.
- Record Screen, Show in Finder and the device menus follow the ones in Xcode's own device window.
- Paired iPhones and iPads running iOS 27 or later can be viewed and controlled over USB or Wi-Fi.

On launch the app makes itself Xcode's preferred display host and leaves that setting in place when you quit. Settings → General → Restore Original Settings puts Xcode back before you uninstall. The app is also a Swift package, so you can build your own simulator window with its SDK.

NeoSimulator needs an Apple silicon Mac with macOS 26.4 or later, Xcode 27 or later and at least one simulator runtime. Version 0.10.3 is notarized, and its releases track changes in each Xcode update.

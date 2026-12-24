---
name: "OpenSnek"
summary: "Configures supported Razer mice and select lighting accessories over USB, dongle, or Bluetooth without Razer Synapse."
category: "Utilities"
tags:
  - razer
  - mouse
  - hardware
  - bluetooth
alternativeTo:
  - razer-synapse
repository: "https://github.com/gh123man/OpenSnek"
website: "https://github.com/gh123man/OpenSnek"
license: "Apache-2.0"
licenseUrl: "https://github.com/gh123man/OpenSnek/blob/main/LICENSE"
download: "https://github.com/gh123man/OpenSnek/releases/latest"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/gh123man/OpenSnek"
  - "https://github.com/gh123man/OpenSnek/blob/main/LICENSE"
  - "https://github.com/gh123man/OpenSnek/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/gh123man/OpenSnek/main/OpenSnek/App/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "OpenSnek contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Plug in a supported Razer mouse or pair it over Bluetooth to change DPI, lighting, and buttons on your Mac. Unlike Razer Synapse, OpenSnek lets you configure those devices directly on macOS without Windows or a second machine.

The project reverse engineers Razer protocols for Basilisk, Naga, Orochi V2, and Lancehead Tournament Edition models. It also offers early lighting-only control over wired USB for the Huntsman Mini, Tartarus Pro, Mouse Dock, and Mouse Dock Pro.

- Adjust DPI stages, polling rate, and sleep timers, and view battery levels on supported models, depending on the connection type.
- Remap supported buttons and save mappings to onboard storage, using the shortcut recorder or manual modifier selection for macOS-intercepted combos like Command + Shift + 4.
- Apply static lighting colors or zones, and use optional menu bar controls for quick DPI changes.
- Share controls between wired USB and dongle connections, checking the feature matrix for model-specific limits.

OpenSnek requires macOS 14 or later. Grant Input Monitoring permission for USB control in System Settings, and allow Bluetooth access when prompted. Limits vary by model: the Naga V3 Pro has no scroll-wheel settings or onboard profile management, and Basilisk V3 Pro Bluetooth lighting is limited to static colors. Saving Naga V2 HyperSpeed edits over Bluetooth still needs hardware testing, and some mapped connections await contributor validation. Releases are signed with a Developer ID and notarized.

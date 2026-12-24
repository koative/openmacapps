---
name: "RightLayout"
summary: "Corrects text typed in the wrong keyboard layout as you type, detecting the language with an on-device CoreML model."
category: "Utilities"
tags:
  - keyboard
  - input
  - keyboard-customization
  - autocorrect
alternativeTo:
  - punto-switcher
repository: "https://github.com/chernistry/RightLayout"
website: "https://github.com/chernistry/RightLayout"
license: "Apache-2.0"
licenseUrl: "https://github.com/chernistry/RightLayout/blob/main/LICENSE"
download: "https://github.com/chernistry/RightLayout/releases/latest"
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "Original author no longer develops it; latest release is 1.2, March 2026."
icon: "./assets/icon.png"
sources:
  - "https://github.com/chernistry/RightLayout"
  - "https://github.com/chernistry/RightLayout/blob/main/LICENSE"
  - "https://github.com/chernistry/RightLayout/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/chernistry/RightLayout/releases/download/v1.2/RightLayout-1.2.pkg"
    credit: "Alex Chernysh"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

If you type "ghbdtn" when you meant "привет", RightLayout swaps the word in place as you type.

The GitHub repository is archived. The original author no longer develops the project and has asked for new maintainers. It requires macOS 13 or later and Accessibility permission for live correction. The .pkg installer is not notarized, so macOS may block it until you allow it in System Settings. Building from source needs Xcode 15 or later and Swift 5.10 or later.

An on-device CoreML model detects wrong-layout typing across English, Russian, and Hebrew with no hotkeys, popups, or notifications. Undo a correction twice and it remembers the exception, adapting to your writing style. It also has deferred correction, manual cycling, and a SwiftUI menu bar settings view.

The README says everything runs locally on your Mac and nothing leaves the device. Unlike Punto Switcher, RightLayout is open source under Apache-2.0. Project name use is governed by separate trademark terms.

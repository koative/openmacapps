---
name: "FingerChord"
summary: "Maps three trackpad gestures to Command-click, Command-W and Command-Q on macOS 27, with haptic feedback."
category: "Utilities"
tags:
  - trackpad
  - gestures
  - mouse
  - keyboard-shortcuts
repository: "https://github.com/heruoxin/FingerChord.app"
website: "https://fingerchord.catchingnow.com/en/"
license: "GPL-3.0-only"
licenseUrl: "https://github.com/heruoxin/FingerChord.app/blob/main/LICENSE"
download: "https://github.com/heruoxin/FingerChord.app/releases/latest"
macos: "27"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/heruoxin/FingerChord.app"
  - "https://github.com/heruoxin/FingerChord.app/blob/main/README.en.md"
  - "https://github.com/heruoxin/FingerChord.app/blob/main/LICENSE"
  - "https://github.com/heruoxin/FingerChord.app/releases/tag/v1.3.0"
  - "https://fingerchord.catchingnow.com/en/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/heruoxin/FingerChord.app/blob/main/docs/media/icon.png
    credit: heruoxin
    license: GPL-3.0-only; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

FingerChord watches the trackpad for three gestures and sends a keyboard command for each. Rest your index and ring fingers and tap the middle finger between them for a Command-click. Click with three fingers to close a window with Command-W, or with four fingers to quit the app with Command-Q.

Each tap between the fingers gives one haptic pulse, and you can keep tapping without lifting the resting fingers. Three- and four-finger clicks keep the trackpad's normal click feel. Any gesture can be turned off on its own, and with all of them off the app stops listening to the trackpad.

The app runs in the background with no Dock or menu bar icon; open it again from Applications or Spotlight to reach its settings. While the settings window is in front, gestures only show up in a trackpad preview there.

Ordinary one- and two-finger clicks are never delayed. A click with three or more fingers waits up to 80 ms to see whether it is a gesture. Command-W and Command-Q are sent by their US keyboard positions, so other layouts may produce a different character.

FingerChord reads the trackpad through Apple's private MultitouchSupport framework and supports macOS 27 only, so a system update may break it. It has been tested on Apple silicon MacBook trackpads; the Magic Trackpad is untested. The notarized disk image needs the Accessibility and Input Monitoring permissions. The interface is in English and Simplified and Traditional Chinese.

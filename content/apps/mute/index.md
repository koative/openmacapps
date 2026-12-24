---
name: "Mute"
summary: "Turns on Do Not Disturb automatically while your microphone or camera is in use."
category: "Utilities"
tags:
  - menu-bar
  - privacy
  - microphone
  - camera
  - automation
repository: "https://github.com/kurama/mute"
website: "https://getmute.app"
license: "MIT"
licenseUrl: "https://github.com/kurama/mute/blob/main/LICENSE"
download: "https://github.com/kurama/mute/releases"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/kurama/mute"
  - "https://github.com/kurama/mute/blob/main/LICENSE"
  - "https://github.com/kurama/mute/releases"
  - "https://getmute.app"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/kurama/mute/main/mute/Assets.xcassets/AppIcon.appiconset/icon_512x512_2x.png"
    credit: "Dorian Grasset"
    license: "MIT; upstream app icon, trademarks retained"
---

Join a Zoom, Teams, Meet, or FaceTime call, and Mute switches on Do Not Disturb as soon as your microphone or camera activates. It works with any app that accesses either input, with no manual setup after first launch. From the menu bar, you can turn Mute on or off and choose whether it watches the microphone and camera together, the microphone alone, or the camera alone.

Microphone detection reads CoreAudio's `kAudioDevicePropertyDeviceIsRunningSomewhere`, the same signal behind the orange menu bar indicator. Camera detection observes `AVCaptureDevice.isInUseByAnotherApplication` with a 2-second polling fallback. On first launch, a brief onboarding flow installs two bundled macOS Shortcuts, Mute On and Mute Off, and verifies they are installed. Those Shortcuts call the system Focus API, so the app avoids private APIs and special entitlements.

Mute requires macOS 14 Sonoma or later. You can install it with Homebrew (`brew install --cask kurama/tap/mute`) or from the notarized DMG on the releases page. It is also on the Mac App Store, though not in the EU because of App Store trader-status requirements. If you build from source in Xcode, set your development team under Signing & Capabilities before running it.

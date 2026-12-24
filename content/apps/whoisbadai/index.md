---
name: "whoisbadai"
summary: "Turns a left AirPod into a motion-sensing whip: a flick cracks an animated whip across the screen with a sound."
category: "Utilities"
tags:
  - airpods
  - motion
  - fun
repository: "https://github.com/pavloshargan/whoisbadai"
website: "https://github.com/pavloshargan/whoisbadai"
license: "MIT"
licenseUrl: "https://github.com/pavloshargan/whoisbadai/blob/main/LICENSE"
download: "https://github.com/pavloshargan/whoisbadai/releases/latest"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/pavloshargan/whoisbadai"
  - "https://github.com/pavloshargan/whoisbadai/blob/main/LICENSE"
  - "https://github.com/pavloshargan/whoisbadai/releases"
---

Hold your left AirPod in one hand and flick it like a whip to crack an animated whip across the screen. Using Core Motion to read the accelerometer and gyroscope, the app plays a sound and draws a rope-physics whip over a transparent, click-through overlay before fading it out. The whip is drawn in code with no images or third-party dependencies, and closing the window leaves it running in the menu bar.

It requires macOS 14 or later plus AirPods Pro, AirPods 3rd generation, AirPods Max, or Beats Fit Pro. To keep the sensor active in your hand, open Bluetooth settings, turn off Automatic Ear Detection, and set Microphone to Always Left AirPod. On first launch, approve Motion & Fitness access and check Enable.

The prebuilt release is unsigned and not notarized, so macOS may report it as damaged. The README says right-click Open will not work, though the release notes suggest it. Clearing the quarantine flag with `xattr -dr com.apple.quarantine /Applications/whoisbadai.app` lets it launch, and a SHA-256 checksum file accompanies the download. You can also build from `whoisbadai.xcodeproj`.

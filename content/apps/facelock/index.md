---
name: "FaceLock"
summary: "Checks the owner's face with the Mac camera when protected apps are opened, then locks the screen on a mismatch."
category: "Privacy & security"
tags:
  - security
  - privacy
  - camera
repository: "https://github.com/MaxSphinx/FaceLock"
website: "https://github.com/MaxSphinx/FaceLock"
license: "MIT"
licenseUrl: "https://github.com/MaxSphinx/FaceLock/blob/main/LICENSE"
download: "https://github.com/MaxSphinx/FaceLock/releases/latest"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/MaxSphinx/FaceLock"
  - "https://github.com/MaxSphinx/FaceLock/blob/main/LICENSE"
  - "https://github.com/MaxSphinx/FaceLock/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/MaxSphinx/FaceLock/releases/download/v1.1.0/FaceLock-macOS-arm64.zip"
    credit: "FaceLock Authors"
    license: "MIT; upstream app icon, trademarks retained"
---

When you switch to a protected app or leave your Mac idle, FaceLock checks your face through the built-in camera using Apple's Vision framework. On a mismatch, it raises a fullscreen lock screen at the screen-saver window level and intercepts shortcuts such as Esc, Cmd+Q, Cmd+W, and Cmd+M. It can also capture a photo with low-light exposure boosting, save it to an incident gallery, and log the event.

FaceLock runs on Apple Silicon Macs only and requires macOS 14 or later plus camera access. When you enable Telegram alerts, the app sends the intruder photo, timestamp, and targeted app name over the network to your Telegram chat through your own bot token.

Five built-in profiles tune walk-away timeouts, audible alarms, shoulder-surfing checks, and presentation-mode suppression for different settings like cafes, work, or home. A battery-aware mode throttles idle scans when unplugged. The CLI handles enrollment, app lists, profiles, PIN lockouts, and Touch ID fallback; the settings window covers Telegram, PIN, and app lists, while the menu bar handles profiles and calibration.

The developer says there is zero cloud telemetry and that face verification runs on the Apple Neural Engine. You can install it via Homebrew, build from source with `make install`, or download the release archive under the MIT license. Apple has not notarized the build. Allow the first launch in System Settings, under Privacy & Security.

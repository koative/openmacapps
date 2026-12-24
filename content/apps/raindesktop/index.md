---
name: "RainDesktop"
summary: "Rain behind your windows on macOS, with drops bouncing off title bars and water rising when you step away."
category: "Utilities"
tags:
  - desktop
  - visual-effects
  - screensaver
repository: "https://github.com/gonzaroman/RainDesktop"
website: "https://github.com/gonzaroman/RainDesktop"
license: "MIT"
licenseUrl: "https://github.com/gonzaroman/RainDesktop/blob/main/LICENSE"
download: "https://github.com/gonzaroman/RainDesktop/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/gonzaroman/RainDesktop"
  - "https://github.com/gonzaroman/RainDesktop/blob/main/LICENSE"
  - "https://github.com/gonzaroman/RainDesktop/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/gonzaroman/RainDesktop/main/Resources/AppIcon.icns"
    credit: "Gonzalo Román"
    license: "MIT; upstream app icon, trademarks retained"
---

Leave your Mac idle for a while and RainDesktop slowly floods the screen behind your windows, complete with waves, bubbles, and swimming fish. While you work, rain falls on the wallpaper, splits off title bars and rounded corners, and trickles down window edges.

- Adjust intensity, wind, bounce, stream width, and volume from the menu bar panel, or right-click the icon to start or stop the rain.
- Hear real-time synthesized rain and thunder with no audio files; it mutes while another app uses your microphone.
- Watch outlined figures with umbrellas land on window tops, walk across, and drift off the corners.
- Turn on Mafia mode, off by default, for cartoon fights with no blood that replace the umbrella figures.
- Run the Metal-rendered simulation at 60 fps, dropping to 30 fps in Low Power Mode.

RainDesktop requires macOS 14 Sonoma or later on Apple silicon or Intel. RainDesktop supports English and Spanish. The release app is not notarized by Apple, so macOS blocks the first launch until you click Open Anyway in System Settings or remove the quarantine attribute. Building from source requires Xcode Command Line Tools, and an app built on your own Mac opens without a Gatekeeper warning.

The app asks for no permissions. The app runs inside Apple's App Sandbox and checks only window outlines, idle time since the last input, and whether another app holds the microphone. Its only network request is a daily GitHub API update check, which you can disable.

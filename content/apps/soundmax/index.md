---
name: "SoundMax"
summary: "Applies a 10-band system equalizer from the menu bar with per-device profiles and AutoEQ headphone curves."
category: "Media"
tags:
  - equalizer
  - audio
  - menu-bar
  - volume
alternativeTo:
  - equalizer-apo
repository: "https://github.com/snap-sites/SoundMax"
website: "https://github.com/snap-sites/SoundMax"
license: "MIT"
licenseUrl: "https://github.com/snap-sites/SoundMax/blob/main/LICENSE"
download: "https://github.com/snap-sites/SoundMax/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/snap-sites/SoundMax"
  - "https://github.com/snap-sites/SoundMax/blob/main/LICENSE"
  - "https://github.com/snap-sites/SoundMax/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/snap-sites/SoundMax/releases/download/v1.1.3-beta/SoundMax-Installer.dmg"
    credit: "Craig"
    license: "MIT; upstream app icon, trademarks retained"
---

When different headphones or speakers need separate tuning across every app, SoundMax applies a 10-band parametric equalizer to your Mac's system audio from the menu bar. Unlike Equalizer APO on Windows, SoundMax brings system-wide parametric equalization to macOS. Each band adjusts up or down by 12 dB using biquad filters, with built-in presets, custom saved presets, and a toggle to bypass processing. It remembers equalizer and volume settings for each output device and optionally launches at login. For HDMI displays where macOS disables hardware volume control, it provides a software slider.

You can also fetch AutoEQ headphone correction curves from the oratory1990 source directly inside the app and apply them to the ten bands. That lookup reaches out over the network to the AutoEQ database; regular audio processing runs locally through Core Audio and AUHAL units.

SoundMax requires macOS 13.0 or later and a separate installation of the BlackHole 2ch virtual audio driver. You must set BlackHole 2ch as your system output and grant microphone access so SoundMax can capture audio from it. Sample rates between BlackHole and your output device should match to avoid crackling or dropouts.

The latest release is marked beta and unsigned, so Gatekeeper may block the first launch until you approve it in System Settings. Building from source requires Xcode Command Line Tools and XcodeGen.

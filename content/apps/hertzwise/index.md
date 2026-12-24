---
name: "Hertzwise"
summary: "Switches the DAC sample rate per track for Apple Music and Tidal, with DAC volume control and per-device headphone EQ."
category: "Media"
tags:
  - audio
  - music
  - music-player
repository: "https://github.com/zeetabit/Hertzwise"
website: "https://zeetabit.github.io/Hertzwise/"
license: "MIT"
licenseUrl: "https://github.com/zeetabit/Hertzwise/blob/main/LICENSE"
download: "https://github.com/zeetabit/Hertzwise/releases/latest"
macos: "15"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/zeetabit/Hertzwise"
  - "https://github.com/zeetabit/Hertzwise/blob/main/LICENSE"
  - "https://github.com/zeetabit/Hertzwise/releases"
  - "https://zeetabit.github.io/Hertzwise/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/zeetabit/Hertzwise/releases/download/v1.0.3/Hertzwise-1.0.3.dmg
    credit: Hertzwise contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Play a lossless or hi-res track in Apple Music or Tidal, and Hertzwise switches your DAC's sample rate to match it so macOS does not resample the audio. It supports playback up to 192 kHz without exclusive mode. When a DAC cannot play a track's exact rate, it selects the nearest supported rate and shows a notice.

To detect formats, it reads Apple Music messages from the unified log and reads Tidal's decoded format from the unified log plus player.log at startup. For Tidal, it switches whichever device Tidal outputs to, even if that differs from your system output. Each output device submenu offers a volume stage for DACs that ignore the Mac's volume and a headphone EQ for AutoEq or PEQdB profiles that filters audio from any app. Both run in one muted process tap bound to the device's clock, passing samples unchanged at full volume with EQ off. These switches default on only for the Lotoo PAW S1.

Hertzwise requires macOS 15 or later, and source builds require Xcode 26 or later. YouTube Music support is planned for later. The release is not notarized, so run xattr -dr com.apple.quarantine /Applications/Hertzwise.app once before opening it. After that, it checks daily for updates and installs them from its menu without new permission prompts.

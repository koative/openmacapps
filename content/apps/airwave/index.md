---
name: "Airwave"
summary: "Controls per-app volume and output routing, and runs per-device Audio Unit effect chains with Spatial and Equalizer."
category: "Media"
tags:
  - audio
  - headphones
  - menu-bar
repository: "https://github.com/sallliisa/Airwave"
website: "https://github.com/sallliisa/Airwave"
license: "GPL-3.0"
licenseUrl: "https://github.com/sallliisa/Airwave/blob/main/LICENSE"
download: "https://github.com/sallliisa/Airwave/releases/latest"
arch: both
macos: "15"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/sallliisa/Airwave"
  - "https://github.com/sallliisa/Airwave/blob/main/LICENSE"
  - "https://github.com/sallliisa/Airwave/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/sallliisa/Airwave/main/Airwave/AppIcon-macOS-Default-1024x1024%401x.png"
    credit: "Airwave contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Play music through headphones while calls go to your Mac's speakers, and set each app's volume independently. In Mixer, you can mute apps or pin them to a connected output device. Airwave saves those choices across restarts and falls back to the system output if a pinned device disconnects. Under Output Devices, you can adjust each device's macOS volume when available, while your volume keys control the active system output.

Each output device keeps its own Audio Unit effect chain, run from top to bottom. You can add multiple copies of installed Audio Units, reorder or bypass cards, and map stereo output to specific channels on multichannel interfaces. Airwave bundles Spatial and Equalizer, which also appear in other Audio Unit hosts after you launch the app from Applications. Spatial applies HRIR convolution with Neutral, Room, and Stage presets and imports HeSuVi WAV files. Equalizer loads Equalizer APO files, folders, clipboard text, or `.apo` archives, and plots the live stereo response.

Closing the window leaves processing active; the main power switch pauses both Mixer and effects without wiping saved settings. Airwave needs macOS 15 Sequoia or later on Intel or Apple silicon, a physical output device, and System Audio Capture permission without microphone access. Virtual and aggregate devices cannot serve as playback targets. Spatial suits stereo headphones and can sound unnatural on speakers. Equalizer does not support Windows registry functions, Windows VST plug-ins, or system-volume loudness correction.

---
name: "Caplo"
summary: "Records the screen, camera and audio, then opens an editor that adds automatic zooms, a styled cursor, captions and backgrounds."
category: "Media"
tags:
  - screen-recording
  - screen-recorder
  - video-editor
  - subtitles
  - source-available
alternativeTo: ["screen-studio"]
repository: "https://github.com/icloudza/caplo"
website: "https://caplo.app"
license: "PolyForm-Noncommercial-1.0.0"
sourceAvailability: "source-available"
licenseNotes: "PolyForm Noncommercial 1.0.0 covers both the source and the installer on the website: personal study, research, hobby projects and nonprofit organisations may use, change and share it. Any commercial use, including use at a company or for paid work, needs a separate licence from the author. This is not an open-source licence."
licenseUrl: "https://github.com/icloudza/caplo/blob/main/LICENSE"
download: "https://github.com/icloudza/caplo/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/icloudza/caplo"
  - "https://github.com/icloudza/caplo/blob/main/LICENSE"
  - "https://github.com/icloudza/caplo/releases/tag/v0.3.0"
  - "https://caplo.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/icloudza/caplo/releases/download/v0.3.0/Caplo-0.3.0.dmg
    credit: Caplo contributors
    license: PolyForm-Noncommercial-1.0.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Caplo records the full screen, a chosen area or a single window, and when you stop it opens the recording in an editor. Zooms are generated from where you clicked and how the pointer moved, and you can add, remove or adjust them on the timeline before exporting the finished video.

The recorder captures the camera, the microphone and system audio at once, keeps its own floating controls out of the frame, and can hide desktop icons. A built-in teleprompter scrolls while you record.

- The cursor is smoothed, gets click effects and can switch between several styles.
- The canvas takes common aspect ratios and platform presets, with backgrounds, padding, rounded corners and shadows.
- Overlays add masks, text, title cards, a camera layout and watermarks.
- Keystrokes can be shown as keycaps, a feature that is off by default and needs the Input Monitoring permission.
- Captions come from the system's on-device speech recognition and can be edited line by line.
- Noise reduction, echo cancellation and silence removal clean up the audio.

Exports go to H.264 or HEVC MP4, ProRes 422 MOV or GIF, up to 4K.

Screen Studio produces the same polished demo videos with automatic zooms and a smoothed cursor, but it is closed source. Caplo's code is public under a noncommercial licence, so using it for paid work needs permission from the author.

The release is a Universal build for Apple silicon and Intel Macs on macOS 15 or later, signed and notarized, and it updates itself through Sparkle. The interface is in Simplified Chinese and English and follows the system language.

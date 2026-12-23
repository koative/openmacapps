---
name: "BitSpring"
summary: "Plays local music files bit-perfect to your DAC at each track's own sample rate, with optional EQ and upsampling."
category: "Media"
tags:
  - music-player
  - audio-player
  - lossless
  - equalizer
  - headphones
  - cross-platform
alternativeTo:
  - roon
repository: "https://github.com/crash2bash/bitspring"
website: "https://bitspring.app"
license: "GPL-3.0-only"
licenseUrl: "https://github.com/crash2bash/bitspring/blob/main/LICENSE"
download: "https://github.com/crash2bash/bitspring/releases/latest"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/crash2bash/bitspring"
  - "https://github.com/crash2bash/bitspring/blob/main/LICENSE"
  - "https://github.com/crash2bash/bitspring/releases/tag/v0.27.1"
  - "https://bitspring.app"
  - "https://bitspring.app/download/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/crash2bash/bitspring/blob/main/apps/desktop/src-tauri/icons/128x128@2x.png
    credit: crash2bash
    license: GPL-3.0-only; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

BitSpring plays your music files and sends the DAC exactly the samples in each one. On the Mac it takes the output device in exclusive (hog) mode with integer output, so no system mixer or resampler sits in between, and every track plays at its own sample rate, from CD quality to 768 kHz.

Formats cover FLAC, ALAC, WAV, AIFF, APE, WavPack, MP3, AAC, Ogg Vorbis and Opus. DSD files in DSF, DFF and SACD ISO form play over DoP, or as PCM when the DAC cannot take DSD.

Sound shaping is off until you ask for it, and an indicator switches from Bit-perfect to Processing, listing what is active.

- A parametric equalizer loads AutoEQ headphone profiles and imports Equalizer APO or EasyEffects settings.
- Crossfeed and upsampling to 192, 384 or 768 kHz come with a choice of filters.
- Any file can be converted to DSD64, DSD128 or DSD256 on the fly.
- Settings are kept per output device, so a headphone correction never plays through the speakers.
- Volume levelling applies one gain per track or album from ReplayGain tags or its own EBU R128 measurement.

Roon sends music to audio devices around the house. BitSpring plays through the computer or phone it runs on.

A quality check reads a file's spectrum to spot fake hi-res, measures dynamic range, and can compare CD rips with the CUETools Database. An ABX blind test lets you check whether you hear a difference. A local API for Home Assistant or a Stream Deck is off by default.

The GitHub build adds Qobuz and TIDAL streaming, which the store versions leave out. The Mac disk image is Universal, declares macOS 10.13 or later, and is ad-hoc signed rather than notarized, so the first launch has to be allowed in Privacy and Security settings.

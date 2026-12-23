---
name: "VCClient"
summary: "Converts your voice to another one in real time with RVC voice models, running on the Mac's GPU."
category: "Media"
tags:
  - voice-changer
  - audio
  - local-ai
  - cross-platform
alternativeTo:
  - voicemod
repository: "https://github.com/w-okada/voice-changer"
website: "https://github.com/w-okada/voice-changer"
license: "MIT"
licenseUrl: "https://github.com/w-okada/voice-changer/blob/v.3/LICENSE"
download: "https://github.com/w-okada/voice-changer/releases/latest"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/w-okada/voice-changer"
  - "https://github.com/w-okada/voice-changer/blob/v.3/LICENSE"
  - "https://github.com/w-okada/voice-changer/blob/v.3/README_en.md"
  - "https://github.com/w-okada/voice-changer/releases/tag/v.3.0.2"
assets:
  - path: ./assets/icon.png
    source: https://github.com/w-okada/voice-changer/blob/v.3/src/apps/gui/src-tauri/icons/icon.png
    credit: w-okada
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

VCClient takes your microphone, converts what you say into another voice while you speak, and sends the result to your speakers or a virtual audio device. Pick that virtual device as the microphone in a call or game and other people hear the converted voice.

The voice comes from an RVC v2 model, and none is included. You either upload a `.pth` file of your own, with its optional index file, or fetch sample models from inside the app. Each sample has its own terms of use. Several models can sit side by side, and pitch and other settings are remembered for each one.

- Pitch shift works in semitones, and an index ratio pulls the sound closer to the training data.
- A shorter chunk length cuts the delay and raises the load on the Mac.
- Network mode lets a browser on a phone or another computer use the converter.
- A REST and WebSocket API gives other programs the same controls.

Voicemod comes with ready-made voices and a soundboard. VCClient has neither: you bring the voice model, and you install a virtual audio device such as BlackHole yourself.

Version 3 is a rewrite that dropped Python, so the download is under 10 MB. The first start fetches about 360 MB of shared models from Hugging Face. On the Mac it runs on Metal and needs macOS 14 and Apple silicon. The app is not signed with a Developer ID or notarized, so macOS blocks the first launch until you allow it.

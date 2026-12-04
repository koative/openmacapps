---
name: "Tomoru"
summary: "Shows live bilingual subtitles for videos, streams, games and meetings, recognised and translated on-device or in the cloud."
category: "AI"
tags:
  - subtitles
  - translation
  - transcription
  - local-ai
  - cross-platform
repository: "https://github.com/ACAne0320/Tomoru"
website: "https://tomoru.acane.dev"
license: "GPL-3.0"
licenseUrl: "https://github.com/ACAne0320/Tomoru/blob/main/LICENSE"
download: "https://github.com/ACAne0320/Tomoru/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ACAne0320/Tomoru"
  - "https://github.com/ACAne0320/Tomoru/blob/main/LICENSE"
  - "https://github.com/ACAne0320/Tomoru/releases/tag/v0.2.7"
  - "https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ACAne0320/Tomoru/blob/main/app/icon/Tomoru.icns
    credit: Tomoru contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tomoru captures the sound your computer plays, recognises the speech and shows it as two-language subtitles in a floating bar. It works on anything with audio: a foreign stream, a raw anime episode, a game or a meeting. You can capture all system audio or one app, such as a browser tab's stream while a game runs.

Both steps can run on the Mac. Speech recognition uses SenseVoice, Qwen3-ASR or Apple's speech framework, and translation uses downloaded Index-Translate or Hy-MT3 models through llama.cpp. Cloud engines are optional, and then text goes only to the service you select. Tomoru never opens the microphone.

Translate ahead shows the gist of a sentence before the speaker finishes, then replaces it with the full line. Scenes hold glossaries for a show, streamer or game, so recurring names come out the same way each time and misheard ones get corrected.

- The subtitle bar can sit on any display, be resized, locked for click-through and hidden from screen recordings.
- Option-Shift-S translates a selected part of the screen, such as unvoiced game dialogue or a sign in a video.
- Optional selection translation adds a button next to text you highlight.
- Subtitle history is off by default and stays local when turned on.

The Mac build needs macOS 26 or later on Apple silicon. It is not notarized, so the first launch needs Open Anyway in Privacy and Security settings, and the app updates itself afterwards. The interface is in English, Simplified and Traditional Chinese, Japanese and Korean.

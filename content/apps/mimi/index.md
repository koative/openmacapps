---
name: "Mimi"
summary: "Shows live translated subtitles over anything your Mac plays or your microphone hears, using a speech service you choose."
category: "AI"
tags:
  - subtitles
  - translation
  - transcription
  - cross-platform
repository: "https://github.com/yuxino/Mimi"
website: "https://mimi.yuxino.cn"
license: "MIT"
licenseUrl: "https://github.com/yuxino/Mimi/blob/main/LICENSE"
download: "https://github.com/yuxino/Mimi/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/yuxino/Mimi"
  - "https://github.com/yuxino/Mimi/blob/main/README_EN.md"
  - "https://github.com/yuxino/Mimi/blob/main/LICENSE"
  - "https://github.com/yuxino/Mimi/releases/tag/v1.7.15"
  - "https://github.com/yuxino/Mimi/blob/main/docs/provider-setup.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/yuxino/Mimi/releases/download/v1.7.15/mimi_1.7.15_aarch64.dmg
    credit: Mimi contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Mimi listens to the sound your Mac is playing, recognises the speech and puts a translated subtitle bar on top of the screen. Start a foreign-language video, stream or online class, turn on Live Subtitles, and lines appear in both languages, or in just the translation or the original.

The subtitle bar can be moved anywhere and restyled with a different size and colour. Immersive Mode hides the controls, and click-through lets you keep working in the app underneath. You can capture all computer audio, a single app's audio, the microphone, or the computer and microphone together.

Recognition and translation run through a service you connect in Settings: OpenAI, Gemini, xAI, DeepSeek and other providers, each with your own API key. Those services may charge for use, and the audio or recognised text goes to the one you pick. On Apple silicon Macs with macOS 26 or later, Apple's on-device speech services work without a key once the language resources are downloaded.

Saving is off by default. When you turn it on, Mimi exports the subtitles as TXT or Markdown, or records the audio as WAV.

The macOS builds need macOS 13 or later and come as separate disk images for Apple silicon and Intel. They are signed with the developer's own certificate rather than notarized, so macOS asks you to approve the first launch. The interface is available in English, Simplified and Traditional Chinese, Japanese, Korean and more than ten other languages.

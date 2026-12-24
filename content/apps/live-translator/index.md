---
name: "Live Translator"
summary: "Translates Mac system audio live on screen and aloud on-device using TranslateGemma, with optional cloud API keys."
category: "Productivity"
tags:
  - translation
  - speech-to-text
  - audio
repository: "https://github.com/umutcetinkaya/live-translator"
website: "https://github.com/umutcetinkaya/live-translator"
license: "MIT"
licenseUrl: "https://github.com/umutcetinkaya/live-translator/blob/main/LICENSE"
download: "https://github.com/umutcetinkaya/live-translator/releases/latest"
arch: both
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/umutcetinkaya/live-translator"
  - "https://github.com/umutcetinkaya/live-translator/blob/main/LICENSE"
  - "https://github.com/umutcetinkaya/live-translator/releases/download/v0.1.0/LiveTranslator-v0.1.0-macOS.dmg"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/umutcetinkaya/live-translator/releases/download/v0.1.0/LiveTranslator-v0.1.0-macOS.dmg"
    credit: "Umut Çetinkaya"
    license: "MIT; upstream app icon, trademarks retained"
---

Play a video, podcast or meeting in another language to follow live translations in a floating panel, with optional spoken playback. Live Translator sits in the menu bar, captures system audio through ScreenCaptureKit with no audio drivers, and freezes each finished sentence so long sessions stay responsive. By default it translates locally with TranslateGemma via MLX, downloading a model sized for your Mac's memory on first launch. You can switch models or delete them in Settings.

Translations are read aloud with built-in macOS voices or optional Piper, OpenAI and Gemini voices, while filtering the app's own speech out of the capture. If you want cloud models, you can add your own OpenAI, Google Gemini or Anthropic Claude API key. Claude handles text only because Anthropic has no audio API.

Free on-device mode needs Apple silicon and macOS 14 or later; Intel Macs need an API key. Capture requires macOS 13 or later and Screen & System Audio Recording permission. Apple's speech recognition runs on-device once a language's dictation model is installed, and uses Apple's servers over the internet until then. Cloud translation sends text and two prior sentences for context, and optional OpenAI Realtime mode streams audio to the provider. The app is signed and notarized, and checks GitHub once per launch for updates unless disabled in `~/.live-translator.json`.

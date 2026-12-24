---
name: "Voxt"
summary: "Voice input and translation in any app, with AI rewriting of what you say plus note and meeting modes for longer audio."
category: "AI"
tags:
  - dictation
  - transcription
  - translation
  - meetings
  - voice-typing
repository: https://github.com/sgl-project/sglang-omni/tree/main/Voxt
website: https://voxt.actnow.dev/
license: "Apache-2.0"
licenseUrl: https://github.com/sgl-project/sglang-omni/blob/main/Voxt/LICENSE
download: https://sgl-project.github.io/sglang-omni/get_started/voxt.html
macos: "15"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/sgl-project/sglang-omni/tree/main/Voxt
  - https://github.com/sgl-project/sglang-omni/blob/main/Voxt/LICENSE
  - https://github.com/sgl-project/sglang-omni/blob/main/Voxt/PROVENANCE.md
  - https://sgl-project.github.io/sglang-omni/get_started/voxt.html
  - https://github.com/sgl-project/sglang-omni/releases/tag/voxt-v2.2.0
  - https://voxt.actnow.dev/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/sgl-project/sglang-omni/main/Voxt/Voxt/Assets.xcassets/VoxtIcon.appiconset/icon_256x256.png
    credit: "hehehai and Voxt contributors"
    license: "Apache-2.0 repository asset; name and icon retained by the Voxt project"
---

Tap the right Option key in any app, speak, and tap it again to type the result at your cursor; press Esc to cancel. Tap right Option with Shift to translate speech or selected text into 22 target languages. Press Control with right Option to rewrite selected text in a card.

Tap right Command to record a voice note instead of typing. Meetings captures your microphone, remote call audio or both, with live captions and a summary afterward. Recording the other side needs System Audio Recording permission. A personal dictionary guides Qwen3-ASR and the language models. History keeps recordings for Retry and exports to Markdown or JSONL.

Voxt requires Apple silicon and macOS 15 or later, and does not run on Intel Macs. First launch needs Microphone and Accessibility permissions, plus about 280 MB for the app and 3.2 GB for the recommended speech model.

Local speech recognition is the default through the SGLang-Omni MLX runtime, while cloud speech and OpenAI-compatible language model APIs are optional. Voxt has no account or analytics, going online only for chosen model downloads, announcements, and update checks. API keys stay in the Keychain, though exporting a library with keys included writes them in plain text.

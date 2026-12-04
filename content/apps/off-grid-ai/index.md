---
name: "Off Grid AI"
summary: "Runs open text, vision, image and speech models on the Mac, with a chat studio and a local OpenAI-compatible API."
category: "AI"
tags:
  - local-ai
  - language-models
  - image-generation
  - chat
  - api
  - cross-platform
alternativeTo:
  - lm-studio
repository: "https://github.com/off-grid-ai/OGAD"
website: "https://getoffgridai.co"
license: "AGPL-3.0-only"
licenseUrl: "https://github.com/off-grid-ai/OGAD/blob/main/LICENSE"
download: "https://github.com/off-grid-ai/OGAD/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/off-grid-ai/OGAD"
  - "https://github.com/off-grid-ai/OGAD/blob/main/LICENSE"
  - "https://github.com/off-grid-ai/OGAD/releases/tag/v0.0.63"
  - "https://getoffgridai.co"
assets:
  - path: ./assets/icon.png
    source: https://github.com/off-grid-ai/OGAD/blob/main/resources/icon.png
    credit: "Off Grid AI contributors"
    license: "AGPL-3.0-only; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Off Grid AI downloads open models and runs them on your Mac for chat, image generation and voice. You pick a model from the built-in catalog or any GGUF file on Hugging Face, and inference runs through bundled llama.cpp, stable-diffusion.cpp, whisper.cpp, sherpa-onnx and Kokoro. There is no account and no API key.

The studio covers chat with text, images and a reasoning mode, and image generation with SDXL, SD 1.5 and 2.1 and Z-Image-Turbo, with a live preview of each step. It also does speech in and out. Projects can search your own documents, and chats can call tools. The same engines answer on one OpenAI-compatible API at localhost port 7878, which can also run without the window.

LM Studio pairs a model catalog with a chat window and a local server too. Off Grid AI adds image generation and speech to the same app, and its code is open. A paid Pro edition adds screen memory, meetings and dictation from a separate private package; none of that is in this build. Anonymous usage data and crash reports are sent only if you turn them on. Version 0.0.63 is for Apple silicon, needs macOS 13 or later and is notarized.

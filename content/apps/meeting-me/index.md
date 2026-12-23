---
name: "Meeting Me"
summary: "Captions and translates calls live on the Mac, then answers questions from the transcript and your files."
category: "AI"
tags:
  - meetings
  - transcription
  - translation
  - subtitles
  - local-ai
alternativeTo:
  - cluely
repository: "https://github.com/Zonghang-FU/Meeting-Me"
website: "https://github.com/Zonghang-FU/Meeting-Me"
license: "GPL-3.0"
licenseUrl: "https://github.com/Zonghang-FU/Meeting-Me/blob/main/LICENSE"
download: "https://github.com/Zonghang-FU/Meeting-Me/releases/latest"
freeDownload: true
macos: "15"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Zonghang-FU/Meeting-Me"
  - "https://github.com/Zonghang-FU/Meeting-Me/blob/main/LICENSE"
  - "https://github.com/Zonghang-FU/Meeting-Me/releases/tag/v3.1"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Zonghang-FU/Meeting-Me/blob/main/docs/images/icon.png
    credit: Meeting Me contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Meeting Me listens to a call and shows what is said as captions in two languages. A shortcut asks an AI model for a reply based on the conversation so far, with your own documents and past meetings as extra sources if you switch that on. Cluely sells the same kind of assistant as a hosted subscription, while Meeting Me can run entirely on local models.

- Speech is recognised with Apple Speech on macOS 26 or with models downloaded to the Mac. Cloud services can be chosen instead.
- Translation works offline with a local model, or through Google and DeepL.
- Answers come from Ollama, Apple Intelligence on macOS 26 or an AI provider you hold a key for. Keys are stored in the Keychain.
- After the call, the audio, a transcript with times and a summary remain in your files.

A local setup is demanding: the models are large downloads and need memory. As soon as a cloud engine is selected, audio or text from the call goes to that company.

The window can be hidden from screen sharing, and the Dock icon can be disguised. macOS does not guarantee that hiding, so do not rely on it. The project itself tells users to get consent from the other participants and to follow the rules of an interview or exam. Recording laws differ by country as well.

Version 3.1 is notarized by Apple and needs an Apple silicon Mac with macOS 15 or later. The interface comes in 11 languages.

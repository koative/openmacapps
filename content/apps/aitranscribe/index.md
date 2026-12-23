---
name: "AITranscribe"
summary: "Menu bar app for on-device speech-to-text with Whisper and Parakeet models, plus polishes and optional cloud APIs."
category: "AI"
tags:
  - speech-to-text
  - transcription
  - local-ai
  - dictation
alternativeTo:
  - macwhisper
repository: "https://github.com/Ljove02/AIT-AiTranscribe-MacOS"
website: "https://github.com/Ljove02/AIT-AiTranscribe-MacOS"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/Ljove02/AIT-AiTranscribe-MacOS/blob/main/LICENSE"
download: "https://github.com/Ljove02/AIT-AiTranscribe-MacOS/releases/latest"
macos: "13"
notarized: false
freeDownload: false
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Ljove02/AIT-AiTranscribe-MacOS"
  - "https://github.com/Ljove02/AIT-AiTranscribe-MacOS/blob/main/LICENSE"
  - "https://github.com/Ljove02/AIT-AiTranscribe-MacOS/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Ljove02/AIT-AiTranscribe-MacOS/main/AiTranscribe/AiTranscribe/Assets.xcassets/AppIcon.appiconset/Icon-iOS-Default-1024x1024@1x.png"
    credit: "Veljko Spasic (Ljove02)"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
---

AITranscribe records from the microphone with a global shortcut and can paste the text at your cursor. Transcription uses Whisper or NVIDIA Parakeet models that run on your Mac. Sessions can capture microphone and desktop audio together, and existing audio or video files can be imported and transcribed. Polishes and summaries run on local MLX models on Apple silicon, or on OpenAI and OpenRouter if you add your own keys. MacWhisper imports and transcribes files in much the same way, but its source is closed, while AITranscribe's code is public. It suits dictation and meeting notes where the audio should stay local by default.

Requires macOS 13.0 or later; local summaries need Apple silicon. The app is not signed with an Apple Developer certificate, so it is not notarized, and the first launch needs right-click, Open or the `xattr` command in the README. Desktop-audio capture asks for Screen Recording permission. The official DMG is pay-what-you-want, so this entry is not marked free. The author may offer separate commercial terms for material he controls; third-party material keeps its own license.

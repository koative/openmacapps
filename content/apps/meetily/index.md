---
name: "Meetily"
summary: "A meeting note taker that records mic and system audio, transcribes it locally and writes AI summaries."
category: "AI"
tags:
  - meetings
  - transcription
  - speech-to-text
  - local-ai
  - privacy
alternativeTo:
  - granola
  - otter-ai
  - fireflies-ai
repository: https://github.com/Zackriya-Solutions/meetily
website: https://meetily.ai
license: "MIT"
licenseUrl: https://github.com/Zackriya-Solutions/meetily/blob/main/LICENSE.md
download: https://github.com/Zackriya-Solutions/meetily/releases
arch: apple-silicon
homebrew: "meetily"
freeDownload: true
featured: false
added: '2026-11-02'
verified: '2026-12-24'
icon: ./assets/icon.png
sources:
  - https://github.com/Zackriya-Solutions/meetily
  - https://github.com/Zackriya-Solutions/meetily/blob/main/LICENSE.md
  - https://github.com/Zackriya-Solutions/meetily/releases
  - https://github.com/Zackriya-Solutions/meetily/blob/main/PRIVACY_POLICY.md
  - https://meetily.ai
  - https://formulae.brew.sh/cask/meetily
  - https://www.granola.ai/security
assets:
  - path: ./assets/icon.png
    source: https://github.com/Zackriya-Solutions/meetily/blob/main/frontend/src-tauri/icons/icon.png
    credit: "Zackriya Solutions"
    license: "MIT; upstream project asset, trademarks retained"
---

Press record in Meetily before a call and it captures your microphone and the Mac's system audio together, showing a transcript as people talk. No bot joins the meeting. Afterwards it writes a summary with a model you pick.

Transcription runs on your Mac with Whisper or Parakeet. You can also import an audio file, or transcribe a saved meeting again with another model or language, a feature marked as beta.

Summaries can stay local through Ollama. Claude, Groq, OpenRouter, OpenAI and compatible endpoints work too, and then the transcript text is sent to that service. Granola, by comparison, does both transcription and summaries in its cloud.

The developer says recordings and transcripts stay on your Mac, and usage analytics are off until you opt in. Official builds may still fetch seasonal artwork from meetily.ai.

The free Community Edition is MIT licensed. Speaker identification, custom summary templates, PDF and DOCX export and automatic meeting detection belong to Meetily PRO, a paid product from the same company.

The Mac build runs only on Apple silicon, with macOS 12 or later according to Homebrew. Metal and Core ML acceleration are switched on automatically.

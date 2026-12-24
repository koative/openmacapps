---
name: "EnviousWispr"
summary: "On-device dictation that transcribes speech with Parakeet or Whisper, optionally polishes it, and pastes the text."
category: "AI"
tags:
  - dictation
  - speech-to-text
  - local-ai
  - privacy
  - voice-typing
repository: https://github.com/saurabhav88/EnviousWispr
website: https://enviouswispr.com
license: "GPL-3.0"
licenseUrl: https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE
download: https://github.com/saurabhav88/EnviousWispr/releases
macos: "14"
homebrew: "enviouswispr"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/saurabhav88/EnviousWispr
  - https://github.com/saurabhav88/EnviousWispr/blob/main/LICENSE
  - https://github.com/saurabhav88/EnviousWispr/releases
  - https://enviouswispr.com
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/saurabhav88/EnviousWispr/main/Sources/EnviousWispr/Resources/AppIcon.icns
    credit: "EnviousWispr contributors"
    license: "GPL-3.0 repository asset; trademarks retained"
---

Hold or toggle a shortcut to record your voice, then wait for EnviousWispr to transcribe it locally and paste the text into your active app. It supports push-to-talk, toggle, and hands-free lock modes, with optional silence trimming and local cleanup for filler words, custom terms, and spoken snippets.

- Speech models run locally: Parakeet Ultra handles European languages fastest, Cohere Large and Small cover a smaller set, and Whisper offers broad coverage with automatic detection.
- EnviousMeet captures calls and in-room meetings without adding a bot, labels speakers, and plays back timestamped audio.
- Optional AI polish fixes grammar and self-corrections using local EG-1, S1-mini, Apple Intelligence, or Ollama, or via OpenAI, Gemini, or Claude.
- File transcription converts local audio and video into speaker-labeled transcripts with SRT or WebVTT export.

EnviousWispr requires macOS 14 or later on Apple Silicon, with macOS 14.2 needed for EnviousMeet call audio and detection, and macOS 26 for Apple Intelligence. Grant Microphone and Accessibility permissions on first launch; Automation is used for paste fallback.

The developer says your audio stays on your Mac. Cloud polish and summaries send only text under your API key, Ollama sign-in, or ChatGPT Plus or Pro plan. Anonymous PostHog analytics and redacted Sentry crash reports are on by default, and both can be turned off in App Settings > Privacy. The app is GPLv3, while the optional EG-1 model is closed source under its own license.

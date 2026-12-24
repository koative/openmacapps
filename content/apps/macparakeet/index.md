---
name: "MacParakeet"
summary: "A local voice app for dictation into any app, transcription of audio and video files, and meeting recording."
category: "AI"
tags:
  - dictation
  - transcription
  - speech-to-text
  - local-ai
  - voice-typing
alternativeTo:
  - otter-ai
  - superwhisper
  - macwhisper
repository: https://github.com/moona3k/macparakeet
website: https://macparakeet.com
license: "GPL-3.0"
licenseUrl: https://github.com/moona3k/macparakeet/blob/main/LICENSE
download: https://github.com/moona3k/macparakeet/releases
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "macparakeet"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/moona3k/macparakeet
  - https://github.com/moona3k/macparakeet/blob/main/LICENSE
  - https://github.com/moona3k/macparakeet/releases
  - https://macparakeet.com
  - https://formulae.brew.sh/cask/macparakeet
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/moona3k/macparakeet/main/Assets/AppIcon.icns
    credit: "Daniel Moon and MacParakeet contributors"
    license: "GPL-3.0 repository asset; trademarks retained"
---

Hold Fn in any Mac app, speak, and MacParakeet pastes the text at your cursor. You can rebind that key, add a second shortcut for an external keyboard, or switch to hands-free capture. Speech recognition defaults to Parakeet v3, or WhisperKit on Macs preferring Korean, Japanese, Chinese, or Cantonese without English.

- Transcribes dragged audio or video files, folders, and supported media or podcast URLs through `yt-dlp` and the iTunes lookup API.
- Records meetings with system audio and microphone, or microphone-only without Screen Recording permission, alongside a live preview.
- Reads local macOS calendars via EventKit for meeting reminders or opt-in auto-start, with no Google or Microsoft sign-ins.
- Runs deterministic cleanup for filler words, custom replacements, and snippet triggers without a language model.
- Ships the `macparakeet-cli` automation tool, also available via Homebrew, for scripting models, prompts, and transcription.

MacParakeet runs on Apple silicon Macs (M1 or newer) only. First launch downloads the default Parakeet model and speaker-detection assets. Nemotron, WhisperKit, and Cohere Transcribe require separate downloads; Cohere is batch-only without live preview, word timestamps, or speaker labels. Parakeet v3 handles English and European languages, not Korean, Japanese, or Chinese.

Core dictation, local-file transcription, and meeting recording can work offline after models are installed, while media imports, updates, telemetry, and cloud or remote AI providers need a network. Unlike Otter.ai, MacParakeet performs speech recognition locally. Apple Intelligence on macOS 26 supports the cleanup route only, on eligible Macs. The build is notarized, so macOS opens it normally.

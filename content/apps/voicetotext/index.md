---
name: "VoiceToText"
summary: "Types your speech into any app with models on your Mac, and records and transcribes meetings."
category: "Productivity"
tags:
  - voice-typing
  - dictation
  - speech-to-text
  - local-ai
  - transcription
  - meetings
alternativeTo:
  - wispr-flow
  - superwhisper
  - macwhisper
repository: "https://github.com/gug007/voice-to-text"
website: "https://voicetotext.cc"
license: "MIT"
licenseUrl: "https://github.com/gug007/voice-to-text/blob/main/LICENSE"
download: "https://github.com/gug007/voice-to-text/releases/latest"
freeDownload: true
macos: "15"
arch: both
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/gug007/voice-to-text"
  - "https://github.com/gug007/voice-to-text/blob/main/LICENSE"
  - "https://github.com/gug007/voice-to-text/releases/tag/v0.3.23"
  - "https://voicetotext.cc"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/gug007/voice-to-text/releases/download/v0.3.23/VoiceToText-0.3.23.dmg"
    credit: "gug007"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Press Option-Space, talk, and press it again. The transcript opens in a small panel where you can fix it, record another take at the cursor, and press Return to paste it into the app you came from. You can switch the review step off for instant pasting, or change the shortcut to hold-to-record.

When you correct a misheard name, VoiceToText offers to remember the fix and applies it to later transcripts. It writes what you say word for word: there are no spoken commands for punctuation and no automatic removal of filler words.

A second part, Conversations, records your microphone together with the sound of a call in any meeting app, without a bot joining. It can also take an audio or video file. Transcription starts after you stop, not live.

- Six models run on the Mac. The default, Parakeet, covers 25 European languages, and the Whisper models cover 99.
- Eleven cloud models from OpenAI, ElevenLabs and Groq need your own API key.
- Speaker labels, summaries and the text-cleaning actions work only with an OpenAI key and send the text or audio there.

Wispr Flow and Superwhisper rewrite dictation as part of the job, and MacWhisper centers on files. VoiceToText does both kinds of work, leaves the wording alone by default and has no paid tier. With a local model, audio stays on the Mac.

It needs macOS 15 or later and is a notarized build for Apple silicon and Intel, though local models are much slower on Intel. Dictation uses the Microphone and Accessibility permissions. Conversations needs Screen Recording, because macOS provides system audio through it. The app keeps the last 200 dictations with their audio until you turn that off.

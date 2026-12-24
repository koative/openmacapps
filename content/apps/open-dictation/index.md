---
name: "Open Dictation"
summary: "Transcribes speech locally from a global shortcut and pastes the text at your cursor."
category: "AI"
tags:
  - dictation
  - speech-to-text
  - local-ai
  - notch
  - voice-typing
repository: https://github.com/kdcokenny/OpenDictation
website: https://github.com/kdcokenny/OpenDictation
license: MIT
licenseUrl: https://github.com/kdcokenny/OpenDictation/blob/main/LICENSE
download: https://github.com/kdcokenny/OpenDictation/releases
macos: "14"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/kdcokenny/OpenDictation
  - https://github.com/kdcokenny/OpenDictation/blob/main/LICENSE
  - https://github.com/kdcokenny/OpenDictation/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/kdcokenny/OpenDictation/main/OpenDictation/Resources/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Kenny (kdcokenny) and Open Dictation contributors"
    license: "MIT repository asset; name and logo retained by the project"
---

Press Option + Space to record from a chosen microphone, transcribe your speech, and paste the text at your cursor. You can toggle recording on and off or hold the shortcut while speaking, and press Escape to cancel. On MacBooks with a notch, a small panel shows recording status; Macs and displays without a notch use audio cues.

Open Dictation requires macOS 14 Sonoma or later on an Apple silicon Mac, so Intel Macs cannot run it. You need Microphone permission to record and Accessibility permission for automatic pasting; without Accessibility access, the transcript stays on your clipboard. Releases are ad hoc signed and not notarized, so Gatekeeper blocks first launch until you remove the quarantine attribute in Terminal.

Whisper runs locally as the default engine. Optional local Parakeet models cover English and European languages through FluidAudio, downloading only when you click Download and Prepare Model. You can use a personal dictionary for hints with Whisper and compatible cloud services, while literal replacements work with every engine. Optional filler-word removal is off by default.

If you prefer cloud transcription, presets cover OpenAI GPT Transcribe, GPT-4o mini Transcribe, OpenAI Whisper, and Groq Whisper Turbo, plus any OpenAI-compatible base URL and model. When a selected microphone is missing, recording stops with an error instead of switching inputs.

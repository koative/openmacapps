---
name: "OpenVoiceFlow"
summary: "Transcribes push-to-talk dictation on your Mac with Parakeet or Whisper and pastes the text at your cursor."
category: "AI"
tags:
  - dictation
  - speech-to-text
  - local-ai
  - menu-bar
  - voice-typing
repository: https://github.com/shimoverse/openvoiceflow
website: https://openvoiceflow.com
license: "AGPL-3.0-or-later"
licenseUrl: https://github.com/shimoverse/openvoiceflow/blob/main/LICENSE
download: https://openvoiceflow.com/download.html
arch: both
macos: "14"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/shimoverse/openvoiceflow
  - https://github.com/shimoverse/openvoiceflow/blob/main/LICENSE
  - https://github.com/shimoverse/openvoiceflow/blob/main/NOTICE
  - https://github.com/shimoverse/openvoiceflow/releases
  - https://openvoiceflow.com/download.html
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/shimoverse/openvoiceflow/main/assets/openvoiceflow-icon-1024.png
    credit: "Shimoverse Studios"
    license: "AGPL-3.0 repository asset; the license grants no rights in the OpenVoiceFlow name or logo"
---

Hold the Fn key, speak, and release to paste transcribed text into your current app. OpenVoiceFlow runs speech recognition on your Mac from the menu bar, defaulting to NVIDIA Parakeet V3 on Apple silicon and Whisper Small on Intel. You can also compare other local models, record meetings, or configure a personal dictionary, spoken snippets, and per-app writing styles. Live previews show words as you speak with Parakeet and Whisper.

Although speech stays on your Mac by default, several settings send data elsewhere or leave text exposed. Anonymous aggregate usage counts and automatic crash reports start enabled; detectable dictation errors can also send technical reports automatically, each with its own switch. During automatic paste, your dictation sits on the clipboard for two seconds so busy editors can read it. Other apps and clipboard managers can grab that text during those two seconds, even in private mode.

The signed universal build needs macOS 14 or newer, and first-time Apple silicon setup downloads about 2.5 GB from Hugging Face. Optional text rewriting defaults to off; it supports local Ollama, on-device Apple Intelligence on macOS 26+, or cloud APIs using your own Keychain-stored keys. Separate opt-in OpenRouter and Meta speech modes send audio to the cloud. Meta live streaming sends audio even from password fields.

The developer says automatic reports exclude dictation text. No account is required, and updates arrive signed via Sparkle.

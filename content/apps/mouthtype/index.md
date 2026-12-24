---
name: Mouthtype
summary: Types what you say into the current app, with speech recognition and cleanup that run on your Mac.
category: AI
tags:
  - dictation
  - speech-to-text
  - local-ai
  - voice-typing
alternativeTo:
  - wispr-flow
repository: https://github.com/CodesWhat/mouthtype
website: https://mouthtype.app
license: GPL-3.0
licenseUrl: https://github.com/CodesWhat/mouthtype/blob/main/LICENSE
download: https://github.com/CodesWhat/mouthtype/releases/latest
freeDownload: true
macos: '26'
arch: apple-silicon
homebrew: codeswhat/tap/mouthtype
featured: false
added: '2026-12-24'
verified: '2026-12-24'
sources:
  - https://github.com/CodesWhat/mouthtype
  - https://github.com/CodesWhat/mouthtype/blob/v0.13.8/README.md
  - https://github.com/CodesWhat/mouthtype/blob/v0.13.8/LICENSE
  - https://github.com/CodesWhat/mouthtype/releases/tag/v0.13.8
  - https://mouthtype.app
  - https://mouthtype.app/compare/wispr-flow/
assets:
  - path: ./assets/icon.png
    source: https://github.com/CodesWhat/mouthtype/blob/v0.13.8/design/icon/AppIcon-1024.png
    credit: Mouthtype contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hold Fn, say what you mean and let go. Mouthtype transcribes the recording and pastes the text into the app you were using. You can also double-tap Fn or press Fn+Space to record hands-free.

Recognition and cleanup run on your Mac once the models have downloaded, and dictating needs no account. You choose how much cleanup happens:

- Basic formatting works without a cleanup model.
- Fast and Thorough use optional local models.
- Writing rules set the tone per app or website.

If a paste fails, the take is saved so you can copy or retry it. You can also drop an audio file on the app and export the transcript as text, SRT or WebVTT. The local database and recordings are not encrypted by Mouthtype, so protect your Mac and its backups.

Japanese, Hindi and Tamil are in beta and need a separate 1.6 GB model. A single recording stops after 20 minutes.

Wispr Flow covers more platforms and sends audio to the cloud. Mouthtype keeps the audio on your Mac, and its released builds run only on Apple silicon with macOS 26 or later.

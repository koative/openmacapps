---
name: "Whispering"
summary: "Dictates with a shortcut, transcribes through local or cloud speech models, and pastes the text at the cursor."
category: "AI"
tags:
  - dictation
  - transcription
  - speech-to-text
  - cross-platform
  - voice-typing
alternativeTo:
  - wispr-flow
  - superwhisper
repository: https://github.com/EpicenterHQ/epicenter
website: https://whispering.epicenter.so/
license: "AGPL-3.0-or-later"
licenseUrl: https://github.com/EpicenterHQ/epicenter/blob/main/LICENSE
download: https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0
arch: apple-silicon
freeDownload: true
homebrew: "whispering"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/EpicenterHQ/epicenter
  - https://github.com/EpicenterHQ/epicenter/blob/main/LICENSE
  - https://github.com/EpicenterHQ/epicenter/blob/main/LICENSE
  - https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0
  - https://formulae.brew.sh/cask/whispering
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/EpicenterHQ/epicenter/main/apps/whispering/src-tauri/icons/icon.png
    credit: "Braden Wong and Epicenter contributors"
    license: "AGPL-3.0-or-later repository asset; name and icon retained by Braden Wong and Epicenter"
---

Hit a shortcut, speak into your mic, and get transcribed text from Whispering. Its source lives in the Epicenter monorepo, and it runs as a standalone desktop app without Epicenter setup. You can transcribe on your computer with Parakeet or Moonshine for English, or Whisper C++ for multiple languages. Recordings, transcripts, and settings stay as plain files, and the app can start at login.

Prebuilt macOS downloads target Apple silicon only, with no Intel Mac build attached to the release. Whispering covers the same dictation task as Wispr Flow, while staying open source under the AGPL license.

Moonshine is an ONNX-based English engine with Tiny (about 30 MB) and Base (about 65 MB) models fetched from HuggingFace. Remote transcription is optional. If you prefer it, Whispering can send dictation to a server you choose instead of running locally. The latest packaged release dates from December 2025, though development in the Epicenter repository continues.

---
name: "OpenSuperWhisper"
summary: "Hotkey dictation for Apple silicon Macs that transcribes speech on-device with Whisper or Parakeet models."
category: "AI"
tags:
  - voice-typing
  - dictation
  - speech-to-text
  - transcription
  - local-ai
  - menu-bar
alternativeTo:
  - superwhisper
repository: https://github.com/Starmel/OpenSuperWhisper
website: https://github.com/Starmel/OpenSuperWhisper
license: "MIT"
licenseUrl: https://github.com/Starmel/OpenSuperWhisper/blob/develop/LICENSE
download: https://github.com/Starmel/OpenSuperWhisper/releases
arch: apple-silicon
macos: "14"
homebrew: "opensuperwhisper"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Starmel/OpenSuperWhisper
  - https://github.com/Starmel/OpenSuperWhisper/blob/develop/LICENSE
  - https://github.com/Starmel/OpenSuperWhisper/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/Starmel/OpenSuperWhisper/blob/develop/OpenSuperWhisper/AppIcon.icns
    credit: "OpenSuperWhisper contributors"
    license: "MIT; upstream project asset, trademarks retained"
---

Record speech on your Mac and turn it into local text by pressing a global shortcut, a modifier key, or a spare mouse button. Hold-to-record mode stops as soon as you let go.

Transcription runs locally with Whisper or Parakeet models downloaded from inside the app, and you can also place `.bin` files in the models directory manually. The app detects languages automatically, includes optional autocorrect for Chinese, Japanese, and Korean, and can insert a space after sentences. Picking the Hebrew Turbo V3 fine-tune sets Hebrew input automatically.

Drop audio files into the app for queued transcription, or open them from Finder with double-click or Open With, including MP4 containers. Switch between built-in, external, Bluetooth, and iPhone Continuity microphones from the menu bar. OpenSuperWhisper is installable via Homebrew; building from source needs `cmake`, `libomp`, `rust`, `ruby`, and `xcpretty`.

It requires macOS 14 or later on an Apple silicon Mac, and Intel compatibility remains on the to-do list. Streaming transcription, custom dictionaries, and agent mode are also planned rather than available.

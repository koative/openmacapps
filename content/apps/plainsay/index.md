---
name: "Plainsay"
summary: "Transcribes dictation directly to your cursor using on-device speech models, with an optional paid cloud tier."
category: "Productivity"
tags:
  - dictation
  - speech-to-text
  - local-ai
  - voice-typing
alternativeTo:
  - wispr-flow
repository: "https://github.com/conrader/plainsay"
website: "https://plainsay.app"
license: "MIT"
licenseNotes: "The README calls this the MIT-licensed client. Plainsay Cloud, the optional hosted transcription and polishing service at US$4 per month, is a separate paid service."
licenseUrl: "https://github.com/conrader/plainsay/blob/main/LICENSE"
download: "https://github.com/conrader/plainsay/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/conrader/plainsay"
  - "https://github.com/conrader/plainsay/blob/main/LICENSE"
  - "https://github.com/conrader/plainsay/releases"
  - "https://plainsay.app"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/conrader/plainsay/main/Scripts/AppIcon.icns"
    credit: "Konrad Sierzputowski"
    license: "MIT; upstream app icon, trademarks retained"
---

Hold a shortcut key, speak, and release to drop transcribed text at your cursor in many native apps, Electron apps, web views, and terminals. If the original window closes or loses focus before pasting, Plainsay holds the text on the clipboard instead.

You can also correct your last dictation with Control-Option-Command-R, undo the last verified change by voice, or edit selected text with Control-Option-Command-E. Unlike Wispr Flow, which uses cloud transcription, Plainsay's Local mode runs on your Mac with no account or word quota, up to 10 minutes per recording. It has no audio file import, so it handles live dictation only.

It requires macOS 14 or newer on Apple silicon. Speech models download separately, with Parakeet Ultra as the default for its 25 supported European languages and Whisper or Cohere available as options. Recommended multilingual models take about 475 to 632 MB, while English-only options start near 150 MB. Editing selected text uses your configured polishing provider and accepts up to 12,000 characters of source text. Releases are signed with a Developer ID and notarized.

In local mode with polishing off, audio stays on your Mac, and usage statistics remain off by default. Automatic checks for signed updates contact api.plainsay.app until you disable them in Settings. Optional Plainsay Cloud sends audio to hosted servers for US$4 per month with up to 900 transcription minutes in a rolling 30-day window. Local History keeps up to 100 transcripts for 30 days unless you clear or disable it.

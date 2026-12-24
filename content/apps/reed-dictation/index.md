---
name: "Reed Dictation"
summary: "Free dictation for Apple silicon Macs: hold a shortcut, speak, and cleaned-up text is typed at your cursor in any app."
category: "Productivity"
tags:
  - dictation
  - voice-typing
  - speech-to-text
  - local-ai
alternativeTo:
  - wispr-flow
  - typeless
repository: "https://github.com/w20labs/reed"
website: "https://reed.w20.ai"
license: "Apache-2.0"
licenseUrl: "https://github.com/w20labs/reed/blob/main/LICENSE"
download: "https://github.com/w20labs/reed/releases"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/w20labs/reed"
  - "https://github.com/w20labs/reed/blob/main/LICENSE"
  - "https://github.com/w20labs/reed/blob/main/NOTICE"
  - "https://github.com/w20labs/reed/releases"
  - "https://reed.w20.ai"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/w20labs/reed/main/Reed.icns"
    credit: "W20 Labs Inc."
    license: "Apache-2.0 repository asset; Reed name and icon retained by W20 Labs Inc."
---

Hold Control and Option, speak, and let go to place cleaned-up text at your cursor in Mail, Slack, Notes, browsers, or editors. Reed strips filler words, resolves self-corrections, and formats numbers, amounts, and dates. It pairs Parakeet Ultra speech recognition with FastEnhancer Tiny noise reduction and keeps your last five dictations in the menu. As an Apache 2.0 alternative to Wispr Flow, it requires no account or subscription.

You need macOS 14 or later on Apple silicon (M1 or newer); Intel Macs are not supported. English is the only supported language for now. Text appears only after you release the shortcut, and the Fn key cannot serve as the shortcut alone. AI cleanup requires macOS 26 with Qwen3.5-4B or Apple Intelligence. Earlier macOS versions fall back to rules-based cleanup. Releases are signed with a Developer ID and notarized.

Setup asks for Microphone and Accessibility permissions so Reed can type at your cursor, or paste and restore your clipboard in Electron and web apps. The speech model is a one-time 632 MB download from Hugging Face. Qwen3.5-4B is an optional 3.1 GB download using about 3 GB of memory, recommended on Max and Ultra chips with 16 GB or more of memory.

After those downloads, dictation works offline. Audio and text stay on your Mac, with no analytics or crash reporting. Network traffic is limited to Hugging Face downloads and Sparkle update checks, which carry your IP address.

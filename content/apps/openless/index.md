---
name: "OpenLess"
summary: "Turns held-hotkey speech into AI-polished text or structured prompts directly at your cursor."
category: "AI"
tags:
  - dictation
  - speech-to-text
  - cross-platform
  - voice-typing
alternativeTo:
  - superwhisper
  - typeless
repository: https://github.com/Open-Less/openless
website: https://openless.top
license: "AGPL-3.0-only"
licenseUrl: https://github.com/Open-Less/openless/blob/beta/LICENSE
download: https://github.com/Open-Less/openless/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Open-Less/openless
  - https://github.com/Open-Less/openless/blob/beta/LICENSE
  - https://github.com/Open-Less/openless/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Open-Less/openless/beta/openless-all/app/src-tauri/icons/icon.icns
    credit: "OpenLess contributors"
    license: "AGPL-3.0 repository asset; OpenLess name and logo retained by the project"
---

Hold a global hotkey, speak through a thought, and release to drop cleaned text or a structured prompt into the active text field.

It strips filler words, handles mid-sentence corrections, and queues back-to-back clips so you can keep talking while earlier ones finish. Recordings can run up to an hour, and you can rewrite or translate selected text by voice. Unlike Typeless, a closed-source tool routed through a vendor cloud, OpenLess lets you pick your own providers or stay offline.

- Mix cloud or local speech engines (like Apple Speech, Whisper-compatible APIs, or MLX) with models such as DeepSeek, OpenAI, or Gemini.
- Switch output styles automatically by app category or specific app, or install custom prompt packs from the Style Marketplace.
- Copy text, short links, text files, or images while recording as material; text and short links blend into output, while images paste or link. Saved history entries can be re-transcribed.
- Keep a personal dictionary and correction rules, importing from JSON, CSV, or Excel, with edit learning only after your approval.

GitHub releases ship macOS builds for both Apple silicon and Intel. The app is ad-hoc signed and not notarized, so Gatekeeper may mark it damaged; fix that by running `xattr -cr /Applications/OpenLess.app`. Ask Anything is temporarily disabled in the current release. The developer says OpenLess collects no telemetry and stores history, dictionaries, and styles locally. API calls go directly to your chosen provider, and optional cloud sync encrypts snapshots before upload.

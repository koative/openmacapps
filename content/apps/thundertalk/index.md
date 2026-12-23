---
name: "ThunderTalk"
summary: "Types dictated Chinese and English at your cursor on Apple silicon, and transcribes files and speaks text with cloned voices."
category: "Productivity"
tags:
  - voice-typing
  - dictation
  - speech-to-text
  - transcription
  - text-to-speech
  - local-ai
  - subtitles
  - mcp
alternativeTo:
  - wispr-flow
  - elevenlabs
  - macwhisper
repository: "https://github.com/realAllenSong/ThunderTalk"
website: "https://thundertalk.entropinia.com/"
license: "AGPL-3.0"
licenseUrl: "https://github.com/realAllenSong/ThunderTalk/blob/main/LICENSE"
download: "https://github.com/realAllenSong/ThunderTalk/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/realAllenSong/ThunderTalk"
  - "https://github.com/realAllenSong/ThunderTalk/blob/main/LICENSE"
  - "https://github.com/realAllenSong/ThunderTalk/releases/tag/v1.22.4"
  - "https://thundertalk.entropinia.com/"
  - "https://wisprflow.ai"
assets:
  - path: ./assets/icon.png
    source: https://github.com/realAllenSong/ThunderTalk/blob/main/assets/icon.icns
    credit: Allen Song
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

ThunderTalk puts your speech at the cursor in any app. Press the hotkey, Right Command by default, either to toggle recording or to hold while you talk, and the text arrives within a second of stopping because finished stretches are recognised while you are still speaking. Esc cancels without pasting.

Recognition runs on your Mac, on the GPU through MLX or on the CPU. The default model is tuned for names and technical terms in Chinese, English and both mixed in one sentence; Qwen3-ASR, SenseVoice, Parakeet and Apple's own recogniser are alternatives. Hotwords, filler removal and number conversion are built in, and every take is kept in History.

Studio covers longer work.

- Transcribe recordings, or YouTube and Bilibili links through a bundled yt-dlp, with speaker labels and exports to TXT, Markdown, SRT, VTT or JSON.
- Burn subtitles into a video or add them as a track.
- Speak text with local engines such as VoxCPM2, IndexTTS-2.5 and Kokoro, including a voice cloned from a 5 to 15 second recording.
- Compose songs and add sound effects to silent video, given enough memory and large one-time model downloads.

AI Proofread and meeting notes are off by default and use a provider you choose, such as Claude Code, Codex, Ollama or an OpenAI-compatible API. A `thundertalk` command and an MCP server expose the same features to scripts and agents.

Wispr Flow also inserts dictated text where you type, but it transcribes in the cloud and needs an account. ThunderTalk keeps audio on your Mac.

It needs an Apple silicon Mac with macOS 15 or later; there is no Intel build. The disk image is about 260 MB, signed with a Developer ID and notarized.

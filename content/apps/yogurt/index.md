---
name: "Yogurt"
summary: "Records meetings from the microphone and call audio, then transcribes and summarises them on the Mac without a bot joining."
category: "AI"
tags:
  - meetings
  - transcription
  - speech-to-text
  - local-ai
  - privacy
  - cross-platform
alternativeTo: ["granola", "otter-ai", "fireflies-ai"]
repository: "https://github.com/FrigadeHQ/yogurt"
website: "https://yogurt.so"
license: "MIT"
licenseUrl: "https://github.com/FrigadeHQ/yogurt/blob/main/LICENSE"
download: "https://github.com/FrigadeHQ/yogurt/releases/latest"
macos: "14.4"
arch: apple-silicon
notarized: true
homebrew: "frigadehq/yogurt/yogurt"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/FrigadeHQ/yogurt"
  - "https://github.com/FrigadeHQ/yogurt/blob/main/LICENSE"
  - "https://github.com/FrigadeHQ/yogurt/releases/tag/v0.3.109"
  - "https://yogurt.so"
  - "https://github.com/FrigadeHQ/homebrew-yogurt/blob/main/Casks/yogurt.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/FrigadeHQ/yogurt/blob/main/app/build/icon.icns
    credit: Yogurt contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Yogurt records your microphone and the other side of a call, then writes a live transcript and a summary on your own computer. No bot joins the meeting and no account is needed. Transcription runs through whisper.cpp, or Apple's SpeechAnalyzer on Macs that support it, and a local open-weight model run by llama.cpp writes the summary.

- Speakers are named from Zoom, Teams and Meet.
- A meeting can be set to any of 99 languages, or to Auto, which follows each side of the call and keeps up when someone switches language.
- When a supported call starts, Yogurt offers to record it, and it stops by itself when the call ends.
- You can ask questions across past meetings and get answers that link to their source.
- Folders and search cover titles, notes and transcripts, and notes or transcripts save as Markdown.
- An optional local MCP server lets other apps on the Mac read notes, transcripts, audio and calendar details.

Meeting data stays in Application Support on the Mac. The app goes online only to download models and check for updates.

Granola and Otter both turn calls into notes, but they send the audio to their own cloud services and need an account. Yogurt does the transcription and the summary on the Mac, at the cost of needing a reasonably fast machine.

The Mac build needs Apple silicon, macOS 14.4 or later and at least 8 GB of memory, and the release is signed and notarized. On a Mac too slow to keep up live, the transcript is written right after the meeting ends instead. Windows and Linux builds are also available.

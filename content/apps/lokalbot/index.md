---
name: "LokalBot"
summary: "On-device meeting notes, dictation, autocomplete and searchable workday recall powered by local AI models."
category: "AI"
tags:
  - local-ai
  - meetings
  - transcription
  - dictation
  - search
  - voice-typing
repository: https://github.com/stevyhacker/LokalBot
website: https://www.lokalbot.com
license: "GPL-3.0"
licenseUrl: https://github.com/stevyhacker/LokalBot/blob/master/LICENSE
download: https://github.com/stevyhacker/LokalBot/releases/latest
macos: "15"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/stevyhacker/LokalBot
  - https://github.com/stevyhacker/LokalBot/blob/master/LICENSE
  - https://github.com/stevyhacker/LokalBot/releases/latest
  - https://github.com/stevyhacker/LokalBot/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/stevyhacker/LokalBot/master/LokalBot/AppIcon.icns
    credit: "LokalBot contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Hold Option and Space to dictate at your cursor in any app, or record microphone and meeting-app audio without adding a bot to the call. LokalBot turns recordings and imported audio or video files into transcripts, recaps, decisions, and action items linked to the discussion. It also suggests inline sentence completions as you type, rewrites selected text on a shortcut, and builds a daily view of open actions. One search covers meeting transcripts and, when turned on, screen activity by keyword or meaning. You can export notes as Markdown to tools like Obsidian or Logseq.

LokalBot requires an Apple silicon Mac running macOS 15 or later, and its CLI and MCP server stay strictly read-only so agents cannot modify your library. Windows and Linux builds remain in alpha. Generated notes serve as a starting point rather than a substitute for checking the original transcript or audio.

The Mac app is notarized and needs no account, and the developer says it has no analytics or telemetry. Built-in AI works offline once the models are downloaded, keeping dictation, autocomplete, and screen recall on your Mac. You can instead choose and approve an external server for features like autocomplete or rewriting. External agent access stays off until you enable specific categories in Settings. Connected clients such as Claude Code or Codex may send returned results to their own model providers.

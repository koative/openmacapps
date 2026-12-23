---
name: "Grux"
summary: "An AI assistant that chats, runs shell commands with undo snapshots, and works with your mail, calendar and meetings."
category: "AI"
tags:
  - local-ai
  - agents
  - chat
  - meetings
  - transcription
alternativeTo:
  - claude-cowork
repository: https://github.com/dotcomjack/grux
website: https://gruxai.com
license: "MIT"
licenseUrl: https://github.com/dotcomjack/grux/blob/main/LICENSE
download: https://github.com/dotcomjack/grux/releases/latest
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/dotcomjack/grux", "https://github.com/dotcomjack/grux/blob/main/LICENSE", "https://github.com/dotcomjack/grux/blob/main/README.md", "https://github.com/dotcomjack/grux/releases/tag/v3.3.1", "https://gruxai.com"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/dotcomjack/grux/blob/main/Grux-Mac/Resources/AppIcon.icns
    credit: Grux contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Grux puts a chat assistant with tools in one Mac window. You type a request and it can run commands in a terminal session in your project, read your mail and calendar, file a meeting transcript or search the web.

It talks to the model you choose: Anthropic with your own API key, an OpenAI-compatible endpoint such as OpenRouter, or a local model through Ollama with no key at all. The developer trained small Grux Local models for this app, and first run offers to download the size that suits the Mac's memory. Some parts still need outside services. Focus log and Compare need an Anthropic key, and Agents and Self-Upgrade drive the Claude Code command line under your own sign-in.

- The shell snapshots your project into a hidden git repository before commands that look destructive, so undo can restore the files.
- Every shell command from chat waits for your approval, and pushes, sudo and piped downloads are held by default.
- Mailbox, Calendar, Contacts, Notes and Documents work against your real accounts on the Mac.
- Meetings record the microphone and system audio and transcribe on the device with WhisperKit.
- A plain text log records each command it runs.

There is no Grux account or server. Claude Cowork works on files and tools through a paid Claude plan, while Grux can run on a local model with no account at all. The 3.3.1 download is for Apple silicon, needs macOS 14 or later, and is signed and notarized. The repository was started in August 2026, and the app has changed quickly since.

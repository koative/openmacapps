---
name: "SuperCmd"
summary: "A keyboard launcher that runs Raycast extensions and adds clipboard history, snippets, dictation and AI actions."
category: "Productivity"
tags:
  - launcher
  - extensions
  - clipboard
  - snippets
  - dictation
  - window-management
alternativeTo:
  - alfred
  - raycast
  - textexpander
repository: https://github.com/SuperCmdLabs/SuperCmd
website: https://supercmd.sh
license: MIT
licenseUrl: https://github.com/SuperCmdLabs/SuperCmd/blob/main/LICENSE
download: https://github.com/SuperCmdLabs/SuperCmd/releases
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/SuperCmdLabs/SuperCmd
  - https://github.com/SuperCmdLabs/SuperCmd/blob/main/LICENSE
  - https://github.com/SuperCmdLabs/SuperCmd/releases
  - https://supercmd.sh
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/SuperCmdLabs/SuperCmd/main/supercmd.png
    credit: "Shobhit Bhosure and SuperCmd contributors"
    license: "MIT repository asset; SuperCmd name and icon retained by the project"
---

Press Alt+Space to open SuperCmd, run Raycast extensions, dictate text, or launch AI actions from your keyboard. It is built with Electron and React, paired with Swift helpers for macOS tasks like window tiling, hotkeys, and snippet expansion.

Unlike Raycast, SuperCmd is open source under the MIT license while running `@raycast/api` and `@raycast/utils` extensions from the Raycast store. You can also import encrypted `.rayconfig` backups locally, though AI chats, clipboard history, and MCP server configs are skipped.

- Hold-to-speak dictation runs on-device with Whisper, Parakeet, or native macOS speech recognition, while read-aloud text-to-speech uses Edge TTS or ElevenLabs, which are not described as local.
- AI chat and inline cursor prompts work with OpenAI, Anthropic, Gemini, OpenAI-compatible endpoints, or local Ollama models.
- Built-in tools cover clipboard history with Cmd+1 to 9 paste, snippets, quick links, file search, notes, calendar events, and a Caps Lock hyper key.
- Window tiling commands reposition and resize windows across halves, thirds, and quarters.

SuperCmd sends one anonymous launch event through Aptabase, and extension installs or uninstalls send the extension name with a random machine ID to `api.supercmd.sh`. Voice recognition stays on your Mac, and AI prompts go directly to the provider you configure. You can install via Homebrew or download Apple silicon or Intel builds, and the first launch may need System Settings approval.

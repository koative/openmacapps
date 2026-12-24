---
name: "TabType"
summary: "Free on-device autocomplete that suggests ghost text in most Mac apps, running a local llama.cpp model."
category: "AI"
tags:
  - local-ai
  - autocomplete
  - ai-writing
repository: "https://github.com/nilava/TabType"
website: "https://github.com/nilava/TabType"
license: "MIT"
licenseUrl: "https://github.com/nilava/TabType/blob/main/LICENSE"
download: "https://github.com/nilava/TabType/releases/tag/v2.1.0"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/nilava/TabType"
  - "https://github.com/nilava/TabType/blob/main/LICENSE"
  - "https://github.com/nilava/TabType/releases/download/v2.1.0/TabType-2.1.0.dmg"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/nilava/TabType/releases/download/v2.1.0/TabType-2.1.0.dmg"
    credit: "TabType contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

As you write in almost any Mac app, TabType shows dimmed ghost-text predictions after your cursor. Press Tab to accept one word, Control-Option-Space for alternatives, or Esc to dismiss. It runs local Qwen3 or Gemma 4 GGUF models through llama.cpp on Metal, recommending Qwen3-4B on 16 GB Macs and Qwen3-1.7B on 8 GB Macs.

TabType reads text above your field with on-device OCR, falling back to the accessibility tree. Token healing finishes partial words, and a text mirror covers apps where inline placement fails. Suggestions appear in terminal AI agent prompts like Claude Code, Codex, and Gemini CLI, never at the shell, and only in chat panels inside code editors. It also adds `/macros`, `:emoji`, and local autocorrect.

It needs macOS 14 or later on Apple silicon and uses the MIT license. The README flags it as an early alpha built with heavy AI assistance and notes it is not notarized. Password fields, password managers, and small search boxes are skipped.

The developer says inference stays on-device with no cloud, account, subscription, or telemetry. Network requests cover only SHA-256-verified model downloads, the public model list, and GitHub update checks. Optional writing history is AES-GCM encrypted locally, optional sync uses passphrase-encrypted iCloud Drive, and logs cap at 5 MB.

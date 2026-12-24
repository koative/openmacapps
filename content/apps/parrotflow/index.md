---
name: "ParrotFlow"
summary: "Scriptable local dictation: on-screen text fixes names, and your own rules format numbers, dates and links."
category: "Productivity"
tags:
  - dictation
  - voice-typing
  - speech-to-text
  - local-ai
alternativeTo:
  - wispr-flow
repository: "https://github.com/znat/parrotflow"
website: "https://parrotflow.io"
license: "GPL-3.0"
licenseUrl: "https://github.com/znat/parrotflow/blob/main/LICENSE"
download: "https://github.com/znat/parrotflow/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/znat/parrotflow"
  - "https://github.com/znat/parrotflow/blob/main/LICENSE"
  - "https://github.com/znat/parrotflow/releases"
  - "https://parrotflow.io"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/znat/parrotflow/main/Resources/AppIcon.icns"
    credit: "ParrotFlow contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

When you dictate into code, notes, or chat, ParrotFlow turns your speech into text on your Mac and formats it with your own rules. A rule can be a pattern replacement or a small script, turning PR numbers into links, names into Slack mentions, or spoken prices into digits. When you fix a misheard word once, the pill offers to learn it. A small judge then checks the whole sentence before applying that term and asks when unsure. Unlike Wispr Flow, which runs in the cloud, ParrotFlow runs its built-in steps locally with no cloud key.

ParrotFlow requires Apple silicon and macOS 15 or later, and uses about 2 GB of disk space and 1 GB of memory. To spell on-screen names and terms right, it reads the window you dictate into when you press the key, which requires Accessibility permission. The build is notarized, so macOS opens it normally.

That screen reading happens on your Mac and skips password managers, Keychain Access, System Settings, and password fields. Setting `transcription.context.every_app: false` limits reading to terminals and Slack. An optional voice mode, off by default, reads answers from Claude Code, Codex, and mini-swe-agent using local PocketTTS.

You can also add prompt commands triggered by a button, a letter, or a spoken phrase. These are the only steps that rewrite your text with a language model, using either a local model through Ollama or a cloud provider you configure.

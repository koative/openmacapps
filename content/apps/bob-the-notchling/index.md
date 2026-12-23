---
name: "Bob the Notchling"
summary: "Puts a small character in the notch that watches your coding agents, types what you dictate and does tasks on your Mac."
category: "AI"
tags:
  - notch
  - coding-agents
  - claude-code
  - dictation
  - voice-typing
  - automation
  - local-ai
repository: "https://github.com/Souravdey777/notchling"
website: "https://notchling.souravdey.space"
license: "MIT"
licenseUrl: "https://github.com/Souravdey777/notchling/blob/main/LICENSE"
download: "https://github.com/Souravdey777/notchling/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "souravdey777/tap/bob-the-notchling"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/Souravdey777/notchling"
  - "https://github.com/Souravdey777/notchling/blob/main/LICENSE"
  - "https://github.com/Souravdey777/notchling/releases/tag/v0.0.4"
  - "https://notchling.souravdey.space"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Souravdey777/notchling/blob/main/assets/icon/bob.icns
    credit: Bob the Notchling contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Bob sits in the MacBook notch and reacts to your coding agents. He shows when a session is reading, editing, running a command or finished, and speaks up when one is waiting for your answer. Hover over the notch for a card per session.

Claude Code reports through hooks, which you add with a Terminal command that edits its settings file. Codex, Cursor's agent, OpenCode and Copilot CLI are found by looking at running processes, so they need no setup.

He also does three other jobs:

- Hold Fn anywhere to dictate. Your words are transcribed on the Mac, tidied up and typed at the cursor.
- Press Shift-Command-Space to talk to him without using your hands.
- Ask for a task, such as moving a calendar event, and he clicks and types through it while you watch.

Before sending, deleting, paying or changing a setting, he asks you to allow it, and no answer within two minutes counts as a no. That check goes by the name of a button, so a click on an unnamed one can pass unasked.

Chat, tasks and dictation clean-up need a model. You can use your own Claude or Gemini API key, or a local model in Ollama or LM Studio. During a task, screenshots go to the cloud model you picked; a local one keeps them on the Mac.

Tasks need the Accessibility and Screen Recording permissions, plus Xcode's command-line tools. This is an early release for Apple silicon with macOS 13 or later. It is not notarized. The Homebrew cask clears the quarantine flag, while the disk image needs approval at first launch.

---
name: "Brok Bot"
summary: "Runs AI agents that use your files, a built-in browser and Mac apps, with local or cloud models."
category: "AI"
tags:
  - ai-agent
  - agents
  - local-ai
  - model-providers
  - automation
  - mcp
  - computer-use
alternativeTo:
  - claude-cowork
repository: "https://github.com/sam-eer12/brok-bot"
website: "https://brokbot.vercel.app"
license: "Apache-2.0"
licenseUrl: "https://github.com/sam-eer12/brok-bot/blob/main/LICENSE"
download: "https://github.com/sam-eer12/brok-bot/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/sam-eer12/brok-bot"
  - "https://github.com/sam-eer12/brok-bot/blob/main/LICENSE"
  - "https://github.com/sam-eer12/brok-bot/releases/tag/v1.1.0"
  - "https://github.com/sam-eer12/brok-bot/blob/main/SECURITY.md"
  - "https://brokbot.vercel.app"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/sam-eer12/brok-bot/releases/download/v1.1.0/Brok-Bot-macOS-arm64.zip"
    credit: "Brok Bot contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

You give Brok Bot a task in a chat window, and an agent works through it with the tools you allow: reading files, browsing the web in a window you can watch, or using Mail, Calendar, Reminders and Messages. When the browser reaches a sign-in page or a CAPTCHA, it stops and hands over to you.

One assistant, Brok, is there from the start. You can build others and let several work on a shared board, where one coordinates and others review. Work in a Git folder can be undone one turn at a time. Tasks can also run on a schedule or when a web page changes.

The model is your choice. The app has its own server for local models and works with Ollama and LM Studio. OpenAI, Anthropic and more than 40 compatible services need your own API key. Dictation runs on the Mac.

- Actions with side effects ask for approval, and a dial sets how much each agent may do alone.
- Keys and saved passwords are kept in the Keychain and are not shown to the model.
- Control of the screen can happen in a Linux or macOS virtual machine or, if you turn it on, on your real desktop.

Claude Cowork does comparable work through a Claude subscription. Brok Bot has no service or account of its own, but you take on the setup and the risk. An agent that can send mail and click for you can make expensive mistakes, so start with narrow permissions.

Version 1.1.0 is an Apple silicon build for macOS 14 or later, ad-hoc signed and not notarized. The release notes tell you to remove the quarantine flag in Terminal. Reading Messages needs Full Disk Access, and replying there is still unfinished.

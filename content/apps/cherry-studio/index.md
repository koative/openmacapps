---
name: "Cherry Studio"
summary: "A desktop AI client for organizing conversations across multiple model providers."
category: "AI"
tags: ["ai-client", "chat", "model-providers"]
alternativeTo:
  - chatgpt
  - perplexity
repository: "https://github.com/CherryHQ/cherry-studio"
website: "https://cherryai.com"
license: "AGPL-3.0"
licenseUrl: "https://github.com/CherryHQ/cherry-studio/blob/main/LICENSE"
download: "https://github.com/CherryHQ/cherry-studio/releases"
arch: both
freeDownload: true
homebrew: "cherry-studio"
featured: false
added: "2026-10-17"
verified: "2026-11-08"
sources: ["https://github.com/CherryHQ/cherry-studio", "https://github.com/CherryHQ/cherry-studio/blob/main/LICENSE", "https://github.com/CherryHQ/cherry-studio/releases", "https://raw.githubusercontent.com/CherryHQ/cherry-studio/main/README.md", "https://github.com/CherryHQ/cherry-studio/releases/tag/v2.1.10", "https://chatgpt.com/"]
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Cherry Studio window with a list of assistants and a chat reply containing a Gantt chart of DeepSeek milestones."
    source: "https://github.com/CherryHQ/cherry-studio/blob/a59eb17360324d243023d6a6f57679871463ef33/.github/images/readme/chat-light-en.webp"
    credit: "Cherry Studio contributors"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/CherryHQ/cherry-studio/blob/main/build/icons/256x256.png", "credit": "Cherry Studio contributors", "license": "AGPL-3.0; project trademarks retained"}, {"path": "./assets/screenshot.webp", "source": "https://github.com/CherryHQ/cherry-studio/blob/a59eb17360324d243023d6a6f57679871463ef33/.github/images/readme/chat-light-en.webp", "credit": "Cherry Studio contributors", "license": "AGPL-3.0 (repository license); upstream README screenshot, trademarks retained"}]
icon: "./assets/icon.png"
---

Cherry Studio puts chats with several AI models in one window. You add providers such as OpenAI, Anthropic or Gemini with your API keys, or point it at local models in Ollama or LM Studio. One question can then go to several models, with the answers compared in the same conversation. Unlike the ChatGPT app, which is tied to OpenAI's own models and account, Cherry Studio puts several providers and local models side by side in one window.

- Agents get their own instructions, models and tool permissions, and can work with files, run commands and use MCP servers.
- Knowledge bases built from files, folders and web pages feed answers in chats and agents.
- Image models generate and edit pictures from prompts.
- Quick translation works from inside other apps, next to a Quick Assistant and text selection tools.

Responses render Markdown, code, formulas and Mermaid charts, and conversations can be exported. Dictation and spoken replies are available, including with local models. The project says conversation history and knowledge bases are kept on the device, with local and WebDAV backups.

What works depends on your provider and setup. Some features need API credentials, downloaded models, extra dependencies or system permissions. The GitHub release has separate DMGs for Apple silicon and Intel. The Community edition is licensed AGPL-3.0, and an Enterprise edition for teams adds central model management and access controls.

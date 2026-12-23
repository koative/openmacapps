---
name: "Miolo"
summary: "Runs your own AI bots in separate spaces, each with memory, tools and routines that work on a schedule."
category: "AI"
tags:
  - ai-agent
  - agents
  - automation
  - mcp
  - cross-platform
repository: https://github.com/migsilva89/miolo
website: https://mioloai.com
license: "MIT"
licenseUrl: https://github.com/migsilva89/miolo/blob/main/LICENSE
download: https://github.com/migsilva89/miolo/releases/latest
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: migsilva89/miolo/miolo
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/migsilva89/miolo
  - https://github.com/migsilva89/miolo/blob/main/LICENSE
  - https://github.com/migsilva89/miolo/releases/tag/v0.1.69
  - https://mioloai.com
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/migsilva89/miolo/blob/main/apps/window/assets/Miolo.iconset/icon_512x512@2x.png
    credit: Miolo contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Miolo sorts AI bots by the thing they look after. You make a space for mail, a project or a group of servers, and each space holds its own data, a full-screen board and the bots that work in it.

A bot has a chat, a memory and a set of skills, and it can run routines on a schedule. Bots can talk to each other and use a browser, a terminal and files. What they have learned is collected in one place where you can read and correct it.

The app comes without a model. You sign in with an account you already have or enter a key for a provider such as Claude, ChatGPT, Gemini or OpenRouter, and usage counts against that account. Keys stay on your computer.

- Each bot has a permission mode that ranges from read only to no questions at all.
- In the usual modes a bot asks before it changes something.
- New kinds of spaces are modules, written by you or built by a bot. Only a demo module with made-up data is included.
- Your phone can open the same spaces through Tailscale.

A bot with a terminal can do real damage, so keep the stricter modes for anything that matters. The project calls itself early and not ready for production, and advises keeping copies of what you cannot lose.

Version 0.1.69 is for Apple silicon and is notarized. The Homebrew cask asks for macOS 14. There is a Windows version too.

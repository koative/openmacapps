---
name: "magpie"
summary: "Points each coding agent at any model, API key or subscription from the menu bar, with failover."
category: "AI"
tags:
  - coding-agents
  - model-providers
  - menu-bar
  - cross-platform
repository: https://github.com/yetone/magpie
website: https://usemagpie.ai
license: "MIT"
licenseUrl: https://github.com/yetone/magpie/blob/main/LICENSE
download: https://github.com/yetone/magpie/releases
macos: "12"
notarized: true
homebrew: "magpie"
freeDownload: true
featured: false
added: '2026-10-29'
verified: '2026-12-24'
icon: ./assets/icon.png
sources:
  - https://github.com/yetone/magpie
  - https://github.com/yetone/magpie/blob/main/LICENSE
  - https://github.com/yetone/magpie/releases
  - https://usemagpie.ai
  - https://usemagpie.ai/docs/privacy
screenshots:
  - src: ./assets/screenshot.webp
    alt: "magpie listing coding agents such as Claude Code and Codex, each with a model picker and an on switch."
    source: "https://github.com/yetone/magpie/blob/65b739ae0658d685a2584e8bd0c729d5220d0d11/site/public/img/agents-light.png"
    credit: "magpie contributors"
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/yetone/magpie/main/build/darwin/magpie.icns
    credit: "yetone (magpie)"
    license: "MIT; upstream app icon, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/yetone/magpie/blob/65b739ae0658d685a2584e8bd0c729d5220d0d11/site/public/img/agents-light.png"
    credit: "magpie contributors"
    license: "MIT (repository license); upstream README screenshot, trademarks retained"
---

Click an agent's model in the magpie menu and pick another from one list. Claude Code can then run on a ChatGPT plan, or Codex on a GLM coding plan. The app changes that setting in the agent's own config file and sends requests through a gateway on your Mac, which translates between the OpenAI, Anthropic and Gemini APIs.

- Sources include subscriptions you are signed in to, API keys and local models.
- With several accounts, the next one takes over when a quota runs out.
- A routing group treats several models as one choice.
- Profiles switch every agent's setup at once.

It supplies no model access of its own. To find existing subscriptions it reads other agents' sign-ins, including items in the Keychain, and you can turn that off.

Prompts go to the providers you select. Masking can replace API keys, passwords and email addresses with placeholders before a request leaves, but it is off until you enable it. Released builds also report usage once a day, such as a random ID, version and the agents and models used. Settings or the DO_NOT_TRACK=1 variable turn that off.

The app needs macOS 12 or later, and Mac builds are signed and notarized. A window, terminal interface, web interface and command line are included alongside the menu bar.

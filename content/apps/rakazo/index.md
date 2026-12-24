---
name: "Rakazo"
summary: "Runs a team of AI bots with memory, routines and their own sandboxed computer, on your Mac, your server or Rakazo's service."
category: "AI"
tags:
  - agents
  - ai-agent
  - automation
  - self-hosted
  - computer-use
  - mcp
  - cross-platform
repository: "https://github.com/elie222/rakazo"
website: "https://rakazo.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/elie222/rakazo/blob/main/LICENSE"
download: "https://github.com/elie222/rakazo/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/elie222/rakazo"
  - "https://github.com/elie222/rakazo/blob/main/LICENSE"
  - "https://github.com/elie222/rakazo/releases/tag/v0.20.0"
  - "https://rakazo.com/download/"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Rakazo showing a chat with an inbox agent, a list of agents on the left and a routine editor on the right."
    source: "https://github.com/elie222/rakazo/blob/e11adfe4102857b695f41f9b5b876197d81a8422/docs/screenshots/readme/routines.png"
    credit: "Rakazo contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/elie222/rakazo/blob/main/apps/desktop/assets/app-icons/default-macos.png
    credit: Rakazo contributors
    license: Apache-2.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/elie222/rakazo/blob/e11adfe4102857b695f41f9b5b876197d81a8422/docs/screenshots/readme/routines.png"
    credit: "Rakazo contributors"
    license: "Apache-2.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

Rakazo gives you AI bots that keep working between conversations. Each bot has its own memory, its own routines and its own computer, a sandboxed machine with a browser, terminal, files and desktop. You can watch a bot work on that screen, take over to sign in somewhere, then hand control back.

- Routines run a bot on a schedule, when an email arrives or from a webhook, and every run is kept.
- Several bots can share a group chat, split a job, check each other and delegate to subagents.
- Bots build dashboards and documents that open full screen and can be shared by link.
- Voice chat and calls work alongside text.
- Models come from the provider you pick, with your own keys, and tools come from app integrations or MCP servers.

On first launch the Mac app asks where Rakazo should run. This computer starts a local server, which on Apple silicon with macOS 26 or later needs no Docker; other Macs run it through Docker Desktop, OrbStack or Docker Engine. Existing instance connects to a Rakazo server you host elsewhere, so bots stay on when the Mac sleeps. The web, iPhone and Android apps talk to the same server, and app.rakazo.com is the hosted option.

Either way you create an account on that server and connect a model before the first bot. The bots' computers can also run with outside sandbox providers such as E2B or Daytona.

The Mac app needs macOS 13 or later, comes as a universal build for Apple silicon and Intel, and version 0.20.0 is notarized.

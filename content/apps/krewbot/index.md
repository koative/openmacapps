---
name: "KrewBot"
summary: "Runs a personal agent on your Mac that handles mail, calendar and browser tasks and asks before acting."
category: "AI"
tags:
  - "ai-agent"
  - "local-ai"
  - "automation"
  - "email"
  - "calendar"
alternativeTo:
  - "claude-cowork"
repository: "https://github.com/krewbot-organization/LocalMuse"
website: "https://krewbot.com"
license: "MIT"
licenseUrl: "https://github.com/krewbot-organization/LocalMuse/blob/main/LICENSE"
download: "https://github.com/krewbot-organization/LocalMuse/releases/latest"
freeDownload: true
macos: "14"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/krewbot-organization/LocalMuse"
  - "https://github.com/krewbot-organization/LocalMuse/releases/tag/v1.7.5"
  - "https://krewbot.com"
  - "https://github.com/krewbot-organization/LocalMuse/blob/main/README.md"
  - "https://github.com/krewbot-organization/LocalMuse/blob/main/install.md"
  - "https://github.com/krewbot-organization/LocalMuse/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/krewbot-organization/LocalMuse/blob/main/apps/Shared/Assets.xcassets/AppIcon.appiconset/mac-512.png", "credit": "KrewBot contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Ask KrewBot to find a flight confirmation, compare it with your calendar and draft a note to the organizer, and it works through the steps in your own accounts. It shows you the draft before anything is sent. Approvals appear on the Mac or in the companion iPhone app.

The agent and its memory live on your computer. What it learns about projects and contacts is kept as Markdown files you can open and edit. Schedules run jobs in the background, and a feed gathers new mail, calendar changes and deadlines.

- The model can run on an Apple silicon Mac, with a recommended choice for each memory size from 8 GB up.
- It can also use a Claude or ChatGPT plan, an API key, a compatible model server or free hosted models.
- Mail connects through IMAP and CalDAV, or through a Composio account for Gmail and Microsoft 365.
- Browser tasks use your signed-in Chrome sessions while you watch, and you can take over at any step.

Claude Cowork needs a paid plan and Claude's models. Here you choose the model, and with a local one your prompts stay on the Mac.

Consider the reach before you connect everything. An agent that reads incoming mail and drives a signed-in browser can be misled by what it reads, so keep the approvals on. Free hosted models have their own data policies.

The Mac app needs macOS 14 or later and is a download of about 750 MB. The README describes it as signed and notarized. A server version runs in Docker.

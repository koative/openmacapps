---
name: "Dyad"
summary: "Builds JavaScript web apps from a chat on your Mac, using your own AI keys or local models, with the code in a local folder."
category: "AI"
tags:
  - app-builder
  - coding-agents
  - local-ai
  - web
  - cross-platform
  - source-available
alternativeTo:
  - lovable
  - replit
repository: "https://github.com/dyad-sh/dyad"
website: "https://www.dyad.sh"
license: "FSL-1.1-ALv2"
sourceAvailability: "source-available"
licenseNotes: "Most of the repository is Apache-2.0. The src/pro folder, which is also part of the official download, is under FSL-1.1-ALv2: you may use, change and share it for any purpose except a commercial product or service that competes with Dyad. Each version of that folder becomes Apache-2.0 two years after its release."
licenseUrl: "https://github.com/dyad-sh/dyad/blob/main/LICENSE"
download: "https://github.com/dyad-sh/dyad/releases/latest"
macos: "12"
arch: both
notarized: true
homebrew: "dyad"
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/dyad-sh/dyad"
  - "https://github.com/dyad-sh/dyad/blob/main/LICENSE"
  - "https://github.com/dyad-sh/dyad/blob/main/src/pro/LICENSE"
  - "https://github.com/dyad-sh/dyad/releases/tag/v1.26.0"
  - "https://www.dyad.sh/docs/getting-started/quickstart"
  - "https://www.dyad.sh/docs/getting-started/publishing-your-app"
  - "https://www.dyad.sh/docs/guides/ai-models"
  - "https://www.dyad.sh/docs/guides/versioning"
  - "https://www.dyad.sh/docs/faq"
  - "https://www.dyad.sh/pro"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Dyad on its start screen, with a list of apps in the sidebar and a prompt box for describing what to build."
    source: "https://github.com/user-attachments/assets/f6c83dfc-6ffd-4d32-93dd-4b9c46d17790"
    credit: "Dyad contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dyad-sh/dyad/blob/main/assets/icon/logo.png
    credit: Dyad contributors
    license: Apache-2.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/user-attachments/assets/f6c83dfc-6ffd-4d32-93dd-4b9c46d17790"
    credit: "Dyad contributors"
    license: "FSL-1.1-ALv2 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

Tell Dyad what you want to build, and an AI model writes a web app while a live preview runs beside the chat. The code is an ordinary project folder on your Mac, so you can open it in any editor and carry on there.

You choose the model. Dyad takes API keys for OpenAI, Anthropic, Google Gemini, OpenRouter and several other providers, a ChatGPT or Claude subscription, or local models served by Ollama or LM Studio.

- Each AI edit is saved as a git commit, and a version list lets you preview an earlier state and restore it.
- Supabase and Neon integrations add a database for apps that need one.
- A GitHub connection pushes the project to a repository, from which a host such as Vercel can publish it.

Lovable also builds web apps from a chat, but it runs them in its cloud and hosts them for you. With Dyad they run on your own Mac, which needs Node.js installed, and publishing goes through your own GitHub and hosting accounts.

It writes JavaScript projects only. Phone apps are possible as web apps in a native shell, not as Swift or Kotlin code.

No sign-up is needed to download it. The free agent mode is limited to 20 messages a day; a paid Pro plan lifts that with AI credits and adds web search, website cloning and image generation.

Version 1.26.0 has separate builds for Apple silicon and Intel, needs macOS 12 or later, and is signed and notarized. A Windows version exists too.

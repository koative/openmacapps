---
name: "bolt.diy"
summary: "Builds full-stack Node.js web apps from prompts, with a code editor, terminal and live preview beside the chat."
category: "AI"
tags:
  - app-builder
  - coding-agents
  - web
  - model-providers
  - cross-platform
alternativeTo:
  - lovable
  - replit
repository: "https://github.com/stackblitz-labs/bolt.diy"
website: "https://stackblitz-labs.github.io/bolt.diy/"
license: "MIT"
licenseNotes: "bolt.diy's own code is MIT. It runs projects with StackBlitz's WebContainer API, a separate product whose terms require a commercial license for production use in a for-profit setting; prototypes and proofs of concept do not need one."
licenseUrl: "https://github.com/stackblitz-labs/bolt.diy/blob/main/LICENSE"
download: "https://github.com/stackblitz-labs/bolt.diy/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/stackblitz-labs/bolt.diy"
  - "https://github.com/stackblitz-labs/bolt.diy/blob/main/LICENSE"
  - "https://github.com/stackblitz-labs/bolt.diy/blob/main/FAQ.md"
  - "https://github.com/stackblitz-labs/bolt.diy/releases/tag/v1.0.3"
  - "https://github.com/stackblitz-labs/bolt.diy/issues/2127"
  - "https://webcontainers.io/enterprise"
assets:
  - path: ./assets/icon.png
    source: https://github.com/stackblitz-labs/bolt.diy/blob/main/assets/icons/icon.icns
    credit: bolt.diy contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Type a prompt into bolt.diy and it writes a full-stack Node.js web app, installs the packages and shows the result running. Chat sits on one side. A workbench with a code editor, terminal, diff viewer and live preview sits on the other, so you can read or change any file yourself.

Projects run inside WebContainers, StackBlitz's in-browser Node.js environment, so you do not install Node.js on the Mac to use the desktop app.

- More than 20 model providers work with your own keys, including OpenAI, Anthropic, Google and OpenRouter. Ollama and LM Studio cover local models.
- Projects can be cloned from Git, pushed back, locked file by file against AI edits, or exported as a ZIP.
- Finished apps deploy to Netlify, Vercel or GitHub Pages from inside the app.
- Supabase can serve as the database, and MCP servers add outside tools.

Lovable bundles the AI model, the backend and the hosting into one account. bolt.diy has no account at all: you bring the model key and pick the host, and your chats stay on the machine you wrote them on.

That last point has a cost. Chats and project snapshots live in the app's browser storage and do not sync, so export or push anything you want to keep.

The maintainers plan no new features and are working on fixes, dependency updates and reliability. Version 1.0.3 is a disk image for Apple silicon that installs an app called Bolt Local and needs macOS 13 or later. It is not signed with a Developer ID or notarized, and its signature does not pass macOS's own check, so your Mac may report the app as damaged and refuse to open it.

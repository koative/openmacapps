---
name: "Kaeso"
summary: "Opens the console of your self-hosted Kaeso AI gateway in a Mac window and switches between several installs."
category: "Developer tools"
tags:
  - self-hosted
  - language-models
  - model-providers
  - usage-tracking
  - mcp
  - cross-platform
repository: "https://github.com/logicplanes/kaeso"
website: "https://kaeso.app"
license: "MIT"
licenseUrl: "https://github.com/logicplanes/kaeso/blob/dev/LICENSE"
download: "https://github.com/logicplanes/kaeso/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/logicplanes/kaeso"
  - "https://github.com/logicplanes/kaeso/blob/dev/LICENSE"
  - "https://github.com/logicplanes/kaeso/releases/tag/v0.10.6"
  - "https://kaeso.app"
  - "https://docs.kaeso.app/console/desktop-app"
  - "https://github.com/logicplanes/kaeso/blob/dev/NOTICE.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/logicplanes/kaeso/releases/download/v0.10.6/Kaeso-0.10.6.dmg
    credit: Devin Oldenburg (Logicplanes)
    license: Kaeso logo, all rights reserved; not covered by the MIT code license
icon: ./assets/icon.png
---

Kaeso for Mac opens the console of a Kaeso gateway in a window of its own. Type the address of your install, sign in through your browser, and manage it without hunting for the right tab. Shift-Command-O switches between installs, and the last four you used stay loaded.

The app is only the front end. Kaeso itself is a server that sits between your software and AI providers such as OpenAI, Anthropic and Gemini, or a local model. You run it with Docker on a Linux machine or your own computer. Without an install of your own, the app can open a read-only demo.

From the console you can:

- route requests across providers, with fallbacks and retries
- set hard or soft budgets for a project, a member or a key
- mask secrets and personal data before a request leaves
- read logs of cost and timing
- offer your MCP servers through one address
- test prompts in a playground, by typing or speaking

Each install keeps its cookies and storage apart from the others. The sidebar can be solid or translucent, and the Liquid Glass style needs macOS 26. The interface is in English, German and Simplified Chinese.

The Mac app is sandboxed, updates itself, and runs on Apple silicon and Intel with macOS 14 or later. Apple has notarized it. The name and logo are not covered by the MIT license, and providers bill you directly for the models you call through the gateway.

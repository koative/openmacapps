---
name: "sHADEX"
summary: "Previews and tunes interface effects such as blur, depth and light, then hands them to a coding agent for your project."
category: "Design"
tags: ["ui-effects", "design-tools", "animation", "mcp", "ai-agents"]
repository: "https://github.com/starbudweiser/sHADEX"
website: "https://github.com/starbudweiser/sHADEX"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/sHADEX/blob/main/LICENSE"
download: "https://github.com/starbudweiser/sHADEX/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources: ["https://github.com/starbudweiser/sHADEX", "https://github.com/starbudweiser/sHADEX/blob/main/LICENSE", "https://github.com/starbudweiser/sHADEX/releases/tag/v1.0.0", "https://github.com/starbudweiser/sHADEX/blob/main/README.md"]
screenshots: []
assets: [{"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/sHADEX/releases/download/v1.0.0/sHADEX.zip", "credit": "sHADEX authors", "license": "MIT (sHADEX repository)"}]
icon: ./assets/icon.png
---

sHADEX lets you try interface effects on your Mac, adjust them and reuse them in your own projects. You pick a blur, a depth effect, a lighting treatment or a transition, and it runs live while you move its settings. Each effect has a card that explains what it is for and what it costs.

When you want one in a project, you can copy the request yourself or pass it to Claude Code or Codex, if one of them is already installed. The agent works on a copy of the project. Nothing changes until you press Apply, and you can reject or undo the changes. sHADEX itself needs no API key.

The same controls are available outside the window. A `shadex` command line tool, installed from Settings, and an MCP server let agents read and change effect settings.

The interface has a workshop view and a catalog view, a dark theme and a sand theme, and is available in French, English, Spanish and Italian.

The repository's MIT license covers the code. The demonstration pictures were generated with FLUX and LTX and remain under the terms of those models, which matters if you plan to reuse them.

The app requires macOS 15 and Apple silicon. It is notarized and checks for updates on its own.

---
name: "DeepDeck"
summary: "Desktop app for DeepSeek Harness that turns verified website operations into WebMCP tools you can reuse."
category: "AI"
tags:
  - ai-client
  - browser
  - automation
  - mcp
repository: "https://github.com/jo32/DeepDeck"
website: "https://deepdeck.getmegaportal.com/"
license: "MIT"
licenseUrl: "https://github.com/jo32/DeepDeck/blob/main/LICENSE"
download: "https://github.com/jo32/DeepDeck/releases/latest"
arch: both
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/jo32/DeepDeck"
  - "https://github.com/jo32/DeepDeck/blob/main/LICENSE"
  - "https://github.com/jo32/DeepDeck/releases"
  - "https://deepdeck.getmegaportal.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jo32/DeepDeck/blob/main/branding/app-icon.png
    credit: DeepDeck contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Describe a website task, and DeepDeck's agent uses existing WebMCP tools in the browser or explores the site and saves verified operations as reusable tools. From Site Agent, you inspect any tools a site already provides and call them in Use mode. When a site lacks what you need, switch to Builder and describe the goal. The agent explores real controls, verifies workflows, and stores working operations per site without changing the website or deploying a separate MCP server. You can review source code, disable tools, or roll back saved versions, with site-provided and generated tools clearly separated.

DeepDeck shares the standard DeepSeek Harness home directory (`$DSH_HOME` or `~/.dsh`), keeping your profiles, model settings, credentials, and plugins compatible with the upstream CLI. You can discover Harness plugins in Settings under Apps or compile local plugin source with Bun Builder.

Configure a model in Settings first. Building tools initially takes time and tokens, site updates can break saved tools until you revalidate them, and measured savings are not yet established. Signed and notarized builds ship for both Apple silicon and Intel Macs; installing via `dsh plugin add` omits the desktop app and its browser bridge. Packaged releases check the update feed shortly after launch. You start downloads manually. Plugin installation validates the GitHub repository, disables lifecycle scripts during dependency installs, and requires confirmation before running a plugin build script.

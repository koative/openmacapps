---
name: Warp
summary: A modern terminal that doubles as a workspace for running and reviewing AI coding agents.
category: Developer tools
tags:
  - terminal
  - coding-agents
  - cross-platform
  - terminal-emulator
alternativeTo:
  - claude-code
  - terminal
repository: https://github.com/warpdotdev/warp
website: https://www.warp.dev
license: AGPL-3.0-only AND MIT
licenseUrl: https://github.com/warpdotdev/warp/blob/master/LICENSE-AGPL
download: https://www.warp.dev/download
freeDownload: true
featured: false
added: '2026-10-17'
verified: '2026-12-24'
icon: ./assets/icon.png
sources:
  - https://github.com/warpdotdev/warp
  - https://github.com/warpdotdev/warp/blob/master/LICENSE-AGPL
  - https://github.com/warpdotdev/warp/blob/master/LICENSE-MIT
  - https://www.warp.dev/blog/warp-is-now-open-source
  - https://www.warp.dev/download
  - https://formulae.brew.sh/cask/warp
  - https://docs.warp.dev/terminal/blocks/
  - https://docs.warp.dev/agents/local-agents/interacting-with-agents/terminal-and-agent-modes/
  - https://docs.warp.dev/getting-started/quickstart/installation-and-setup/
  - https://docs.warp.dev/support-and-community/privacy-and-security/privacy/
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Warp window with an agent running tasks on the left and a code diff review panel on the right."
    source: "https://github.com/user-attachments/assets/9976b2da-2edd-4604-a36c-8fd53719c6d4"
    credit: "Warp contributors"
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/warpdotdev/warp/master/app/channels/stable/icon/no-padding/256x256.png
    credit: Denver Technologies, Inc. (Warp)
    license: Warp name and logo are trademarks of Denver Technologies, Inc.; not covered by the code licenses
  - path: ./assets/screenshot.webp
    source: "https://github.com/user-attachments/assets/9976b2da-2edd-4604-a36c-8fd53719c6d4"
    credit: "Warp contributors"
    license: "AGPL-3.0-only AND MIT (repository license); upstream README screenshot, trademarks retained"
---

Type a command in Warp and it lands, with its output, in a block that you can copy, search, filter, bookmark or share on its own. The same window runs coding agents. Press Command-Return on an empty prompt to start a conversation with Warp's built-in agent, or run a command-line agent such as Claude Code, Codex or Gemini CLI.

That is the main difference from Claude Code, which is one of the agents Warp can host, and from Terminal, which does not come with an agent. You can keep using Warp as an ordinary terminal, since agent controls stay mostly out of the way until you ask for them.

Creating an account is optional. Warp's hosted AI and cloud features run on the company's servers, and paid plans exist for heavier agent use. In Settings, under Privacy, the Help improve Warp switch controls analytics and the collection of some content, including AI prompts and console text. Crash reports and cloud storage of AI conversations have their own switches. Secret redaction for AI requests is off until you enable it.

Warp runs on macOS 10.14 or later with Metal, on Apple silicon or Intel. The client has been open source since 2026. Its two UI framework crates are MIT and the rest is AGPL-3.0.

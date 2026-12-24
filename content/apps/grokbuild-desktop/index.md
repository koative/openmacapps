---
name: "GrokBuild Desktop"
summary: "Wraps the grok agent CLI in a Mac window with project workspaces, resumable sessions and custom model settings."
category: "Developer tools"
tags:
  - coding-agents
  - terminal
  - workspaces
repository: "https://github.com/rimusz/grok-build-desktop"
website: "https://rimusz.net/grokbuild-desktop-the-native-macos-home-your-grok-build-cli-deserves/"
license: "Apache-2.0"
licenseUrl: "https://github.com/rimusz/grok-build-desktop/blob/main/LICENSE"
download: "https://github.com/rimusz/grok-build-desktop/releases/latest"
macos: "26"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/rimusz/grok-build-desktop"
  - "https://github.com/rimusz/grok-build-desktop/blob/main/LICENSE"
  - "https://github.com/rimusz/grok-build-desktop/releases/latest"
  - "https://rimusz.net/grokbuild-desktop-the-native-macos-home-your-grok-build-cli-deserves/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/rimusz/grok-build-desktop/main/AppIcon.png"
    credit: "GrokBuild Desktop contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Add a project folder, start a session and GrokBuild Desktop runs the grok command-line agent for it, showing replies, tool calls, permission prompts and diffs in a window. The CLI still does the reasoning, so its skills, MCP servers, permissions and `AGENTS.md` files keep working.

- Parallel sessions sit in tabs, with a status for each in the sidebar and a notification when one finishes or needs input.
- You can steer a running turn, queue follow-up prompts or rewind the chat to an earlier message.
- Git branches and worktrees are managed from the project sidebar.
- Saved agents and roles keep instructions for recurring jobs such as research or review.

Settings can also add OpenAI-compatible models to `~/.grok/config.toml`, which the grok terminal interface then uses too. That part needs no project or login. Cursor models work through a local bridge that requires Node 22.13 or later and your Cursor API key. The key is stored in Application Support, not in the Keychain.

You need macOS 26 or later and the grok CLI. Run `grok login` in Terminal before your first session. Tools such as `gh` or `uv` must be on your login shell's PATH. Browser and computer use stay off until you enable them in Settings. Releases are signed and notarized. The project is independent and Apache-2.0 licensed.

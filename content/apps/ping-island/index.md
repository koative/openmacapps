---
name: "Ping Island"
summary: "A notch and menu bar panel that shows AI coding agent sessions and lets you answer their prompts in place."
category: "Developer tools"
tags:
  - notch
  - coding-agents
  - menu-bar
  - notifications
repository: https://github.com/erha19/ping-island
website: https://erha19.github.io/ping-island/
license: "Apache-2.0"
licenseUrl: https://github.com/erha19/ping-island/blob/main/LICENSE.md
download: https://github.com/erha19/ping-island/releases/latest
macos: "14"
homebrew: "ping-island"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/erha19/ping-island
  - https://github.com/erha19/ping-island/blob/main/LICENSE.md
  - https://github.com/erha19/ping-island/releases
  - https://github.com/erha19/ping-island/blob/main/docs/privacy-policy.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/erha19/ping-island/main/PingIsland/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Ping Island contributors"
    license: "Apache-2.0; upstream project asset, trademarks retained"
---

When an AI coding agent pauses for approval, Ping Island expands from the notch or menu bar so you can answer without hunting through tabs. It monitors Claude Code, Codex CLI, Gemini CLI, Antigravity CLI, Hermes Agent, Pi Agent, Oh My Pi, Qwen Code, Kimi CLI, OpenClaw, OpenCode, Cursor, Qoder, CodeBuddy, and GitHub Copilot.

- Approve or deny tool calls, reply to follow-up prompts, and optionally turn on per-session auto-approve for Claude Code.
- Jump back to the matching iTerm2, Ghostty, Terminal.app, tmux pane, or IDE window in one click.
- Drag the active mascot out as a floating companion, and pick PingIsland native, macOS, or Pixel themes with separate light, dark, or system appearance.
- Use macOS system sounds, built-in 8-bit cues, or a local OpenPeon or CESP sound pack.
- Follow remote SSH terminals by bootstrapping the Linux `PingIslandBridge` to forward hooks and Codex app-server activity back to your Mac.

Ping Island requires macOS 14 or later and ships via Homebrew Cask, DMG, or ZIP, with Developer ID signing, notarization, and Sparkle updates. The docked notch stays black regardless of theme or appearance. Window switching asks for Accessibility and Apple Events permissions, and integrations write hooks or plugins into agent configs such as `~/.gemini/settings.json` and `~/.kimi/config.toml`. Anonymous usage telemetry is optional, but its consent box is already ticked during first setup. You can turn it off in the settings.

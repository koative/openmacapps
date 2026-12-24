---
name: "Agent Beacon"
summary: "Menu bar status lights showing whether local coding agent tasks are done, waiting, failed or still running."
category: "Developer tools"
tags:
  - coding-agents
  - menu-bar
  - agents
  - monitoring
repository: "https://github.com/XiaoLuoLYG/agent-beacon"
website: "https://github.com/XiaoLuoLYG/agent-beacon"
license: "MIT"
licenseUrl: "https://github.com/XiaoLuoLYG/agent-beacon/blob/main/LICENSE"
download: "https://github.com/XiaoLuoLYG/agent-beacon/releases"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/XiaoLuoLYG/agent-beacon"
  - "https://github.com/XiaoLuoLYG/agent-beacon/blob/main/LICENSE"
  - "https://github.com/XiaoLuoLYG/agent-beacon/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/XiaoLuoLYG/agent-beacon/main/Assets/AppIcon/AgentBeacon.icns"
    credit: "XiaoLuoLYG"
    license: "MIT; upstream app icon, trademarks retained"
---

When several coding agents run at once, you can glance at the menu bar to see which tasks are done, need review, failed, or are still running. Click the icon to open the four-light panel, hover to expand the task list, and click a row to jump back to the originating app. An optional floating desktop strip is also included.

Agent Beacon only reports states it can verify and does not guess from private app UI. Because it is a first preview release, integrations beyond Codex, Claude Code, Cursor, and Gemini CLI are still in progress. It reads local session metadata for Codex, composer header metadata for Cursor, and explicit updates in `~/.agent-beacon/status.json`.

Local shims track CLI-launched agents and generic commands, paired with `agent-beacon-run` for wrapping commands and `AgentBeaconStatus` for diagnostics and manual updates. Restart your terminal after connecting agents. The preview DMG is unsigned and triggers Gatekeeper, so right-click the app and choose Open. The README also suggests piping a remote `curl` script to `bash`, which installs to `~/Applications`, adds helpers, and clears macOS quarantine. You can build from source with `make`.

Agent Beacon stays local by default and avoids showing prompts, model responses, conversation bodies, source files, terminal output, or logs.

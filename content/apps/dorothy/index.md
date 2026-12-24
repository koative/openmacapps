---
name: "Dorothy"
summary: "A desktop control room for running, scheduling and supervising several AI coding agents at once."
category: "AI"
tags: ["coding-agents", "automation", "kanban", "terminal"]
repository: "https://github.com/Charlie85270/Dorothy"
website: "https://dorothyai.app"
license: "MIT"
licenseUrl: "https://github.com/Charlie85270/Dorothy/blob/main/LICENSE"
download: "https://github.com/Charlie85270/Dorothy/releases"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-10-17"
verified: "2026-12-24"
sources: ["https://github.com/Charlie85270/Dorothy", "https://github.com/Charlie85270/Dorothy/blob/main/LICENSE", "https://github.com/Charlie85270/Dorothy/releases/tag/1.2.9"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/Charlie85270/Dorothy/main/public/icon-512.png", "credit": "Charlie85270 and Dorothy contributors", "license": "MIT repository asset; trademarks retained"}]
screenshots: []
---

Run Claude Code, Codex, Gemini, Grok, and local coding agents side by side in separate terminal sessions instead of juggling one window per project. Dorothy gives each agent its own PTY session, keeps state across restarts, and supports git worktrees for isolated branch work.

A supervising agent can spin up, monitor, and stop other agents through MCP tools. You can also organize work on a Kanban board that moves tasks from backlog to done and assigns capable agents automatically.

- Schedule recurring Claude Code jobs with cron expressions backed by launchd on macOS.
- Poll GitHub via the gh CLI or Jira via its REST API to launch temporary agents for new pull requests and issues.
- Steer agents remotely from Telegram or Slack by supplying your own bot tokens.
- Store shared markdown notes, tags, and attachments in a local SQLite-indexed Vault accessible to every agent.

Releases ship as arm64 DMG and ZIP builds for Apple silicon. Remote integrations, Google Workspace, and SocialData require your own API keys, OAuth setup, or extra tools like gcloud and gws. An unattended execution mode passes `--dangerously-skip-permissions`, which lets agents act without asking first.

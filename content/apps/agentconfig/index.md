---
name: "AgentConfig"
summary: "Manages the config files and API keys of AI coding agents, including Codex and Claude Code, with switchable profiles."
category: "Developer tools"
tags:
  - coding-agents
  - agents
  - developer-utilities
repository: "https://github.com/iHongRen/AgentConfig"
website: "https://github.com/iHongRen/AgentConfig"
license: "Apache-2.0"
licenseUrl: "https://github.com/iHongRen/AgentConfig/blob/main/LICENSE"
download: "https://github.com/iHongRen/AgentConfig/releases"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/iHongRen/AgentConfig"
  - "https://github.com/iHongRen/AgentConfig/blob/main/LICENSE"
  - "https://github.com/iHongRen/AgentConfig/releases/tag/v1.0.1"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/iHongRen/AgentConfig/releases/download/v1.0.1/AgentConfig.dmg"
    credit: "iHongRen and AgentConfig contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Switch between API keys and configuration files for Codex, Claude Code, OpenCode, and Qwen Code from one macOS window. AgentConfig keeps separate profiles in their own sections, so you can hold multiple accounts and swap them with one click. It handles config and auth files for Codex (`~/.codex/config.toml` and `~/.codex/auth.json`), Claude Code (`~/.claude/settings.json` and `~/.claude.json`), OpenCode (`~/.config/opencode/opencode.json` and `~/.local/share/opencode/auth.json`), and Qwen Code (`~/.qwen/settings.json` and `~/.qwen/settings.json.env`). When scanning OpenCode, it also reads `opencode.jsonc`, though applying a profile always writes to `~/.config/opencode/opencode.json`.

You can add or remove environment variables visually across `.zshrc`, `.zprofile`, `.bashrc`, and `.bash_profile`, and `.zshrc` edits use a managed block so existing content stays intact. The editor offers syntax highlighting across formats, Cmd+F search, and formatting. You can also drag files in to add them and use right-click actions in the sidebar. AgentConfig detects external edits automatically and rolls back failed writes.

AgentConfig requires macOS 14 or later on an Apple silicon Mac. Alongside the DMG release, the README offers a `curl | sh` install script. If macOS displays a security warning on launch, the README tells you to remove the quarantine attribute using `xattr -dr com.apple.quarantine /Applications/AgentConfig.app`. The developer says the app makes no network requests, keeps all data locally, and never uploads API keys or config files.

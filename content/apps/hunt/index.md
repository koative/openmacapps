---
name: "Hunt"
summary: "Shows which project or coding agent started each dev server on your Mac, and stops it or opens its terminal."
category: "Developer tools"
tags:
  - ports
  - processes
  - monitoring
  - docker
  - kubernetes
  - coding-agents
  - disk-usage
  - developer-utilities
repository: "https://github.com/Osama-Yusuf/hunt"
website: "https://github.com/Osama-Yusuf/hunt"
license: "MIT"
licenseUrl: "https://github.com/Osama-Yusuf/hunt/blob/main/LICENSE"
download: "https://github.com/Osama-Yusuf/hunt/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/Osama-Yusuf/hunt"
  - "https://github.com/Osama-Yusuf/hunt/blob/main/LICENSE"
  - "https://github.com/Osama-Yusuf/hunt/releases/tag/v1.9.31"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Osama-Yusuf/hunt/blob/main/assets/icon.png
    credit: Hunt contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Search for port 3000 in Hunt and it tells you which project, Git branch and coding agent started the server that occupies it. From there you can stop the server or jump to the terminal window it runs in.

Ports are one of nine tabs, and you can hide those you do not need:

- Home collects problems, such as runaway processes and agents waiting for you.
- Sessions lists tmux, Zellij and screen sessions with their folders.
- Containers manages Docker and Kubernetes, including logs.
- Agents follows Claude Code, Codex and OpenCode, with the plan usage left.
- Storage maps your disk, clears caches and finds duplicates.
- Jobs shows launchd and cron entries and creates new ones.
- Apps and Machines cover running programs and other computers.

Only Claude Code reports whether it is working, waiting or done. For Codex and OpenCode, Hunt shows the session without a state.

To read plan usage, Hunt signs in to Anthropic and OpenAI with the logins those tools already store on your Mac. The developer says there is no telemetry. Other connections go to GitHub, for updates and merged pull requests, and to the machines or clusters you add.

Monitoring another computer means running an install command there with `sudo`. The script checks the agent's signature before installing it. Storage works better with Full Disk Access, which is optional. Opening terminal windows needs the Automation permission, and the app itself can be locked with Touch ID.

Version 1.9.31 is notarized by Apple and runs on Apple silicon Macs with macOS 13 or later.

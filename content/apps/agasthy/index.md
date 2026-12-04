---
name: "AGASTHY"
summary: "Maps the repositories, runtimes, packages and coding agents on a developer Mac, and shows what breaks before you remove something."
category: "Developer tools"
tags:
  - developer-utilities
  - coding-agents
  - usage-tracking
  - cleanup
  - local-first
repository: "https://github.com/HMAKT99/Agasthy"
website: "https://github.com/HMAKT99/Agasthy"
license: "Apache-2.0"
licenseUrl: "https://github.com/HMAKT99/Agasthy/blob/main/LICENSE"
download: "https://github.com/HMAKT99/Agasthy/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/HMAKT99/Agasthy"
  - "https://github.com/HMAKT99/Agasthy/blob/main/LICENSE"
  - "https://github.com/HMAKT99/Agasthy/releases/tag/v0.1.11"
assets:
  - path: ./assets/icon.png
    source: https://github.com/HMAKT99/Agasthy/releases/download/v0.1.11/AGASTHY-0.1.11-macos-universal.dmg
    credit: AGASTHY contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

AGASTHY scans a developer's Mac and links what it finds into one graph: cloned repositories, installed runtimes and which copy is active, packages from Homebrew, npm and other managers, AI tools, MCP servers and instruction files such as `CLAUDE.md`. You open a package, runtime or tool and ask what would break if it went away, and the answer is simulated before anything is touched.

Coding agents get their own view. Each Claude Code, Codex, Gemini CLI, Cursor or Aider session is listed with its ports, MCP servers and dev servers, and AGASTHY points out servers an agent left running after it exited. Token use and estimated cost come from the agents' local logs, per day, session, project and model, without reading your prompts.

- Disk cleanup offers only rebuildable folders that Git ignores, such as `node_modules`, `target` and virtual environments, and moves them to a quarantine you can restore from.
- Security checks flag outdated packages and tools of unknown origin, with opt-in vulnerability advisories.
- Snapshots record a setup and give the commands to rebuild it on another machine.
- Plain questions such as "what is using my RAM" work without a model; Ollama, LM Studio or a hosted model can be added.

Every action runs as a dry run first and asks for confirmation, and it never uses `sudo`. A command-line tool covers the agent, process and usage views without the app.

The 0.1.11 universal download lists macOS 12 or later. Apple silicon is the tested platform and Intel is a preview. The app is ad-hoc signed and not notarized, so the first launch has to be allowed in Privacy & Security.

---
name: "mGIT"
summary: "Stages, commits and reviews Git repositories in a window, from a command line tool or through an MCP server."
category: "Developer tools"
tags: ["git", "git-client", "github", "cli", "mcp"]
alternativeTo: ["sourcetree"]
repository: "https://github.com/starbudweiser/mGIT"
website: "https://github.com/starbudweiser/mGIT"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mGIT/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mGIT/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources: ["https://github.com/starbudweiser/mGIT", "https://github.com/starbudweiser/mGIT/blob/main/LICENSE", "https://github.com/starbudweiser/mGIT/releases/tag/v1.5.4", "https://github.com/starbudweiser/mGIT/blob/main/README.md"]
screenshots: []
assets: [{"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mGIT/releases/download/v1.5.4/mGIT-1.5.4.zip", "credit": "mGIT authors", "license": "MIT (mGIT repository)"}]
icon: ./assets/icon.png
---

mGIT is where you review changes, stage them by file or by hunk, and commit. The diff view can be unified or side by side. History, branches, stashes, amending and undoing the last commit are in the same window, and pull requests are handled through the `gh` tool.

It can replace Sourcetree for that daily work. The difference is that the window is paired with an `mgit` command and an MCP server, so a script or an AI agent can act on the same repository while you watch. Commands can print JSON. You can require confirmation before the server pushes or does anything destructive.

For public GitHub repositories, two more panels are available:

- statistics on release downloads, visits, visitor sources and stars, collected daily to keep a longer history than GitHub does;
- feedback, listing issues, pull requests and discussions opened by other people, with private notes and replies.

With Claude Code installed, an agent in the feedback panel can read threads and draft replies. It is read-only and publishes nothing.

The interface comes in French, English, Spanish and Italian, with adjustable text and interface sizes. mGIT requires macOS 14 on Apple silicon, is notarized and updates itself from GitHub releases.

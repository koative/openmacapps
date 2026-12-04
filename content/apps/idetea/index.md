---
name: "IDE TEA"
summary: "Edits code in a fast Rust IDE where terminal coding agents ask questions through forms and every command waits for approval."
category: "Developer tools"
tags:
  - code-editor
  - ide
  - coding-agents
  - git
  - debugging
  - vim
  - cross-platform
repository: "https://github.com/fabiocmazzo/idetea"
website: "https://idetea.belabs.cloud/"
license: "Apache-2.0"
licenseUrl: "https://github.com/fabiocmazzo/idetea/blob/main/LICENSE"
download: "https://github.com/fabiocmazzo/idetea/releases/latest"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/fabiocmazzo/idetea"
  - "https://github.com/fabiocmazzo/idetea/blob/main/LICENSE"
  - "https://github.com/fabiocmazzo/idetea/releases/tag/v0.23.0"
  - "https://idetea.belabs.cloud/"
---

IDE TEA is a code editor written in Rust with the iced toolkit, built for people who run a coding agent such as Claude Code or Codex in a terminal beside it. It puts no chat model in the window. Instead, an agent writes a small JSON file and the IDE turns it into a form for you to answer: options, checkboxes, text, images, sounds or a step-by-step manual test.

Commands an agent wants to run in the terminal are shown in full before anything happens. A helper can work in its own git worktree. Permissions live in your own configuration, so a project cannot grant itself access. One command writes the protocol into a project's `AGENTS.md` and `CLAUDE.md`.

- Editing has multiple cursors, an optional vim mode, a file tree and project search.
- An integrated terminal, git staging, diffs, commits, push and pull are extensions you can turn off.
- Language servers come preconfigured for rust-analyzer, clangd, pyright, gopls and others, and debugging uses gdb or lldb-dap.
- Previews cover Markdown, SVG, images and PDF.

A pixel-art teacup called Tea flags a waiting question and can shrink into the status bar. The interface comes in Portuguese, English, Spanish, French, German, Italian, Japanese and Simplified Chinese. Settings, keys and panels live in one TOML file, and there is no account or telemetry.

The project is still before 1.0. The Mac download is a tar archive holding an ad-hoc signed `IDE TEA.app` for Apple silicon, which is not notarized; running `./idetea --install-desktop` from it creates the app in `~/Applications`. There is no Intel build yet.

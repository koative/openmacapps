---
name: "PullMark"
summary: "Renders local Markdown files and GitHub pull request documentation diffs with inline review comments."
category: "Developer tools"
tags:
  - markdown
  - code-review
  - git
repository: "https://github.com/jedijashwa/pullmark"
website: "https://pullmark.app"
license: "MIT"
licenseUrl: "https://github.com/jedijashwa/pullmark/blob/main/LICENSE"
download: "https://github.com/jedijashwa/pullmark/releases/latest"
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/jedijashwa/pullmark"
  - "https://github.com/jedijashwa/pullmark/blob/main/LICENSE"
  - "https://github.com/jedijashwa/pullmark/releases"
  - "https://pullmark.app"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/jedijashwa/pullmark/main/assets/AppIcon.icns"
    credit: "PullMark contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Open local Markdown files, press Space in Finder for a Quick Look preview, or open a GitHub pull request to read rendered diffs with changed words highlighted. PullMark focuses on design docs, runbooks, and READMEs rather than source code.

- Render GitHub-flavored Markdown, offline KaTeX math, Mermaid diagrams, and YAML front matter, with pan-and-zoom inspection and PDF or HTML export.
- Compare pull requests inline or side by side, leave review comments or suggestions, and detect blocks moved verbatim.
- Add beta margin notes to local drafts, stored as HTML comments so coding agents can read and address them in place.
- Diff a local file against its last 25 commits, any branch, or another file, or inspect a commit gutter with blame history.
- Navigate with `⌘K` quick open, full-text search across sidebar files, a `pullmark` CLI, and multiple interface languages.

PullMark is not a full code review client and displays only Markdown files from a pull request; code changes stay in your usual tool. It needs macOS 13 or later. Release DMGs are notarized, while building from source with `make app` requires a Swift 6 toolchain and produces an ad-hoc signed app that Gatekeeper may block on first launch.

GitHub access reuses your existing credentials with no separate login, and remote images and browsed repo files stay in memory without touching disk. A Content Security Policy blocks scripts and event handlers inside hostile Markdown HTML, and Quick Look previews allow no scripts.

---
name: "Papilot"
summary: "LaTeX editor where you mark up the compiled PDF, an AI agent edits the source, and changes come back as typeset diffs."
category: "Writing"
tags:
  - latex
  - writing
  - research
  - agents
  - pdf
  - cross-platform
repository: "https://github.com/PapilotAI/papilot"
website: "https://papilot.ai"
license: "MIT"
licenseUrl: "https://github.com/PapilotAI/papilot/blob/main/LICENSE"
download: "https://github.com/PapilotAI/papilot/releases/latest"
macos: "13"
arch: both
notarized: false
homebrew: "papilotai/tap/papilot"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/PapilotAI/papilot"
  - "https://github.com/PapilotAI/papilot/blob/main/LICENSE"
  - "https://github.com/PapilotAI/papilot/releases/tag/v0.15.0"
  - "https://papilot.ai"
  - "https://github.com/PapilotAI/homebrew-tap/blob/main/Casks/papilot.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/PapilotAI/papilot/blob/main/desktop/assets/icon.icns
    credit: Papilot contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Papilot edits a LaTeX paper from its compiled PDF. You select a sentence, or draw a box around an equation or a figure, and write what should change. The AI agent gets the exact source lines behind that spot, whichever `.tex` file they sit in, and makes the edit.

Each change comes back as a before-and-after view on the typeset PDF. You accept it, reject it or comment on it, and nothing reaches the paper until you accept.

- Live sync with Overleaf sends accepted changes to co-authors in about a second, and their edits arrive in your files with their names on them.
- Any connected agent can do the work, using your existing login or API key, or the built-in Papilot Writer, and you can rerun a request with another one.
- Each task runs in its own git worktree, and committing accepted changes is a separate step, so every edit stays in the history.
- A template library covers theses, journal and conference kits, slides, posters and CVs, and points more than 400 conferences to the template they ask for.
- Over Tailscale, the same session opens on a phone or tablet for reading and marking up the PDF.

Papilot needs Git, a TeX distribution and a signed-in agent on the Mac. It is an Electron app with separate builds for Apple silicon and Intel, plus Windows, Linux and an npm package. The Mac builds need macOS 13 or later and are only ad-hoc signed, not notarized, so macOS asks you to allow the app in Privacy & Security on first launch.

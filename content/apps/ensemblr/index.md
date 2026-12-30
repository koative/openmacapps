---
name: "Ensemblr"
summary: "Runs Claude Code, Codex and Pi side by side, each task in its own git worktree, with diff review and pull requests."
category: "AI"
tags:
  - coding-agents
  - git
  - worktrees
  - code-review
  - cross-platform
alternativeTo:
  - conductor
repository: "https://github.com/ensemblr-hq/ensemblr"
website: "https://www.ensemblr.dev/"
license: "Apache-2.0"
licenseUrl: "https://github.com/ensemblr-hq/ensemblr/blob/master/LICENSE-APACHE"
download: "https://github.com/ensemblr-hq/ensemblr/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: true
homebrew: "ensemblr-hq/tap/ensemblr"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots:
  - src: ./assets/agents.png
    alt: "A chat where one agent delegates to sub-agents, beside a panel listing each agent's model, status and context use."
    source: https://github.com/psoldunov/awesome-gpui/blob/86e2b271e6577343fb2eb2280f89c6c1f0eeec09/ensemblr.png
    credit: Philipp Soldunov
sources:
  - https://github.com/ensemblr-hq/ensemblr
  - https://github.com/ensemblr-hq/ensemblr/blob/master/LICENSE-APACHE
  - https://github.com/ensemblr-hq/ensemblr/releases/tag/v0.3.6
  - https://github.com/ensemblr-hq/ensemblr/blob/master/docs/guide/ensemblr/README.md
  - https://github.com/ensemblr-hq/ensemblr/blob/master/docs/guide/ensemblr/review.md
  - https://github.com/ensemblr-hq/ensemblr/blob/master/docs/guide/ensemblr/agent-modes.md
  - https://github.com/ensemblr-hq/homebrew-tap/blob/main/Casks/ensemblr.rb
assets:
  - path: ./assets/agents.png
    source: https://github.com/psoldunov/awesome-gpui/blob/86e2b271e6577343fb2eb2280f89c6c1f0eeec09/ensemblr.png
    credit: Philipp Soldunov
    license: CC0-1.0
  - path: ./assets/icon.png
    source: https://github.com/ensemblr-hq/ensemblr/releases/download/v0.3.6/Ensemblr-0.3.6-arm64.dmg
    credit: Philipp Soldunov
    license: Registered EU trade mark of Philipp Soldunov; not covered by the Apache-2.0 code license
icon: ./assets/icon.png
---

Add a git repository to Ensemblr, start a workspace for each task and tell a coding agent what to do in its chat tab. Every workspace has its own worktree and branch, so one agent can fix a login bug while another reworks the sidebar in the same repository. A board shows them all, from backlog to done.

The agents are Claude Code, Codex and Pi. You need at least one of them installed and signed in, and each keeps its own login. One agent can start others in their own chat tabs, and the Agents panel shows what each is doing. Quitting the window does not stop them: a background process keeps the work going until you come back.

Three controls limit what an agent does:

- Plan Mode lets it read and search, then submit a plan before it edits your code.
- A workspace set to Read only refuses changes.
- AFK, for when you step away, has the agent settle questions itself and open a pull request, which it never merges.

Changes appear in a diff where you can comment on a line, send the comment to the agent and mark files as viewed. Pull requests on GitHub and merge requests on GitLab go through the `gh` and `glab` command-line tools, so sign in to the one you use. Conductor needs a GitHub login either way. You can also start a workspace from a Linear, Kaneo, GitHub or GitLab issue.

Separate notarized downloads cover Apple silicon and Intel Macs on macOS 14 or later. There is a Linux build too.

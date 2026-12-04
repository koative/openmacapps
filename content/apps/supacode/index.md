---
name: "Supacode"
summary: "Runs several coding agents in parallel, each in its own git worktree and terminal, with sessions that survive quitting the app."
category: "Developer tools"
tags:
  - coding-agents
  - terminal
  - git
  - worktrees
  - source-available
repository: "https://github.com/supabitapp/supacode"
website: "https://supacode.sh"
license: "FSL-1.1-ALv2"
sourceAvailability: "source-available"
licenseNotes: "FSL-1.1-ALv2: you may use, change and redistribute Supacode for any purpose except a Competing Use, meaning a commercial product or service that substitutes for Supacode or offers substantially similar functionality. Each release becomes available under the Apache-2.0 license two years after it is published. No trademark rights are granted."
licenseUrl: "https://github.com/supabitapp/supacode/blob/main/LICENSE"
download: "https://github.com/supabitapp/supacode/releases/latest"
macos: "26"
arch: both
notarized: true
homebrew: "supacode"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/supabitapp/supacode"
  - "https://github.com/supabitapp/supacode/blob/main/LICENSE"
  - "https://github.com/supabitapp/supacode/releases/tag/v0.11.9"
  - "https://supacode.sh"
  - "https://formulae.brew.sh/cask/supacode"
assets:
  - path: ./assets/icon.png
    source: https://github.com/supabitapp/supacode/blob/main/apps/supacode.sh/public/supacode-app-icon.png
    credit: Supacode contributors
    license: FSL-1.1-ALv2; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Supacode gives each coding task its own git worktree and its own terminal, so several agents can work on one repository at the same time without colliding. You create a worktree from the sidebar, a hotkey, the command palette, the `supacode` command-line tool or a deeplink, and run Claude Code, Codex or Copilot in it.

Sessions run inside zmx, a small session daemon, rather than as children of the app. Quit and relaunch, and every terminal reattaches where you left it, scrollback included.

- The sidebar refreshes branch, file and pull request state live, and lifts worktrees that need you, such as an agent waiting for input, to the top.
- A badge on each pane shows whether its agent is busy, waiting or idle, and notifications fire when one needs you.
- Repositories on a remote host can be managed over SSH, a feature still in beta.
- Plain folders get the same persistent terminals, tabs and scripts as repositories.
- Named scripts run in their own tab and show up in the palette and as deeplinks.

Each terminal is rendered by libghostty, with tabs and horizontal or vertical splits. With GitHub connected, a worktree's pull request checks and merge readiness appear in the sidebar. The app updates itself through Sparkle.

Supacode needs macOS 26 or later. The download is a Universal build for Apple silicon and Intel, signed with a Developer ID and notarized. Its code is public under the Functional Source License, which bars competing commercial products and turns into Apache-2.0 for each release after two years. Prowl, also listed here, is a fork of it.

---
name: "Helicon"
summary: "Puts Meta's Muse Code CLI in a desktop window with projects, session history, inline diffs, approvals and a file viewer."
category: "Developer tools"
tags:
  - coding-agents
  - agents
  - cross-platform
repository: "https://github.com/HarjjotSinghh/helicon"
website: "https://helicon.sh"
license: "MIT"
licenseUrl: "https://github.com/HarjjotSinghh/helicon/blob/prod/LICENSE"
download: "https://github.com/HarjjotSinghh/helicon/releases/latest"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/HarjjotSinghh/helicon"
  - "https://github.com/HarjjotSinghh/helicon/blob/prod/LICENSE"
  - "https://github.com/HarjjotSinghh/helicon/releases/tag/v0.23.7"
  - "https://helicon.sh/install/macos"
assets:
  - path: ./assets/icon.png
    source: https://github.com/HarjjotSinghh/helicon/blob/prod/apps/desktop/src-tauri/icons/icon.icns
    credit: Helicon contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Helicon is a desktop front end for Muse Code, Meta's coding agent, which otherwise runs only in the terminal as `muse`. First install the CLI and run `muse login`. Helicon then starts every session through that CLI, using the same login and the approval rules you configure. Each conversation shows up as a thread in a window rather than as scrolling terminal output.

The sidebar groups work by project folder, including isolated Git worktrees, and lists every task and session under it. Any of them can be resumed, even sessions started from the `muse` terminal interface.

- Inline diffs show each change the agent proposes.
- Approval requests appear in the thread according to the policy you set, and Helicon never skips them.
- A file viewer beside the thread reads source code, Markdown, images, video and PDFs, and opens paths the agent mentions.
- The usage page shows the five-hour window and weekly cap that Muse Code reports for your plan.
- Goals, background tool calls and workflow runs can be paused, stopped or retried from the window.

The same React interface runs as a web app against a remote `muse serve` daemon, and a VS Code extension offers it inside the editor. The desktop app is built with Tauri. Version 0.23.7 is a Universal build for Apple silicon and Intel Macs on macOS 10.13 or later, ad-hoc signed and not notarized, so macOS asks you to approve the first launch.

Helicon is unofficial. Meta neither makes nor endorses it. Using it needs a Muse Code plan or pay-as-you-go billing with Meta, since every request runs through your own `muse` account.

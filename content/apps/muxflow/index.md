---
name: "Muxflow"
summary: "Runs coding agents in tmux sessions on your Mac or over SSH, with notifications, a file browser, Git and port forwarding."
category: "Developer tools"
tags:
  - coding-agents
  - terminal
  - ssh
  - git
  - agents
repository: "https://github.com/gal064/muxflow"
website: "https://gal064.github.io/muxflow/"
license: "MIT"
licenseUrl: "https://github.com/gal064/muxflow/blob/main/LICENSE"
download: "https://github.com/gal064/muxflow/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/gal064/muxflow"
  - "https://github.com/gal064/muxflow/blob/main/LICENSE"
  - "https://github.com/gal064/muxflow/releases/tag/v0.1.45"
  - "https://gal064.github.io/muxflow/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/gal064/muxflow/blob/main/apps/desktop-gpui/assets/icons/icon.png
    credit: "Muxflow contributors"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Muxflow is a desktop front end for tmux, built for running coding agents on other machines. Sessions live on the host, so you can close the app, restart the laptop or switch computers and every window, pane and process is still running when you return. Sessions show up as workspaces and tmux windows as tabs.

It attaches to Linux or macOS hosts through your existing OpenSSH config. A small helper on the host talks over SSH and a private Unix socket rather than a TCP port, and the app can install or upgrade it for you. Several hosts can sit side by side.

- Paste a screenshot or file from the Mac into a remote pane; Muxflow uploads it and types the path.
- Browse, edit and download files on the host, and diff, stage, commit and push with Git.
- See which ports are listening on a host and forward one with a click.
- Get a notification when a Codex, Claude Code or pi agent stops on a question or finishes.

An Android app shows agent states, lets you read a terminal and reply, and adds hold-to-talk voice replies. Hosts need tmux 3.3 or newer. The Mac app is an Apple silicon build for macOS 14 or later, and version 0.1.45 is notarized.

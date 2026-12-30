---
name: AkiTTY
summary: A terminal where you approve what coding agents run and can use a pane from your phone.
category: Developer tools
tags:
  - terminal
  - coding-agents
  - ssh
  - remote-control
  - split-panes
repository: https://github.com/defai-digital/akitty
website: https://github.com/defai-digital/akitty
license: MIT
licenseUrl: https://github.com/defai-digital/akitty/blob/main/LICENSE
download: https://github.com/defai-digital/akitty/releases/latest
freeDownload: true
macos: '27.2'
arch: apple-silicon
bundles:
  - Akitty
featured: false
added: '2026-12-30'
verified: '2026-12-30'
sources:
  - https://github.com/defai-digital/akitty
  - https://github.com/defai-digital/akitty/blob/1c5a86c3c2728321a1d25c3007ce09ac9c22de1d/README.md
  - https://github.com/defai-digital/akitty/blob/1c5a86c3c2728321a1d25c3007ce09ac9c22de1d/docs/REMOTE_CONTROL.md
  - https://github.com/defai-digital/akitty/blob/1c5a86c3c2728321a1d25c3007ce09ac9c22de1d/docs/USER_GUIDE.md
  - https://github.com/defai-digital/akitty/blob/1c5a86c3c2728321a1d25c3007ce09ac9c22de1d/docs/AGENT_NATIVE.md
  - https://github.com/defai-digital/akitty/blob/main/LICENSE
  - https://github.com/defai-digital/akitty/releases/tag/v3.0.7
assets:
  - path: ./assets/icon.png
    source: https://github.com/defai-digital/akitty/blob/1c5a86c3c2728321a1d25c3007ce09ac9c22de1d/assets/icon-source.png
    credit: DEFAI Private Limited
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Run a build in one pane, watch its log in the next, and let a coding agent work in a third. When the agent wants to run a command in one of your shells, AkiTTY can show the exact command and the pane it is meant for. Deny is selected by default.

What you can approve depends on the agent. For Claude Code and Codex it covers supported Bash prompts. Other tools, such as Grok and Kimi Code, send their requests through a local bridge that you turn on first. Agents otherwise keep the permissions you gave them, so this is not a sandbox.

Workspaces keep local shells running after you close the window. The same works for Linux machines over SSH, with a small helper installed there. Search, profiles, window layouts and a global shortcut for a quick terminal are included.

Remote Control opens chosen panes in a phone browser:

- You scan a QR code and compare six digits before you allow the phone.
- An allowed phone can type in those shells.
- The connection goes through a Cloudflare tunnel. The developers say it is encrypted from the Mac to the phone, so Cloudflare can't read it.
- Locking the Mac ends the share, unless you choose otherwise.

AkiTTY needs macOS 27.2 or later on Apple silicon, which rules out many Macs. The project says its installer checks the app's signature and notarization. It looks for updates in the background.

---
name: "ShellLeap"
summary: "Keeps SSH hosts in an encrypted vault and opens terminals, SFTP transfers and port forwards from them."
category: "Developer tools"
tags:
  - ssh
  - sftp
  - terminal
  - file-transfer
  - mcp
  - cross-platform
alternativeTo:
  - termius
repository: "https://github.com/shareefsakk2/shellleap"
website: "https://shellleap.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/shareefsakk2/shellleap/blob/master/LICENSE"
download: "https://github.com/shareefsakk2/shellleap/releases/latest"
freeDownload: true
macos: "12"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/shareefsakk2/shellleap"
  - "https://github.com/shareefsakk2/shellleap/blob/master/LICENSE"
  - "https://github.com/shareefsakk2/shellleap/releases/tag/v1.2.5"
  - "https://shellleap.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/shareefsakk2/shellleap/blob/master/build/icon.png
    credit: ShellLeap contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Save a server once in ShellLeap and open a terminal or a file browser on it with a click. Hosts sit in groups, and existing entries can be imported from your SSH config file. For a one-off connection, press Control-Shift-P and type `user@server`.

- Terminals live in tabs that can be split in two, and you can type into both halves at once.
- The SFTP view has your Mac on one side and the server on the other.
- Snippets store commands you run often.
- Jump hosts and local port forwarding are part of a host's settings.
- Errors, warnings and IP addresses are highlighted in log output.

Hosts, passwords and keys are encrypted with AES-256 under a master password. To move them, you export one encrypted file. That is the main difference from Termius, which syncs between devices and has phone apps: ShellLeap has no account and no cloud.

Coding agents such as Claude Code can use saved servers through a local MCP server, without seeing the passwords. It is off at first. You choose the level for each agent and server, from read-only to full control, and changes can wait for your approval. The project warns that read-only is a safeguard and no guarantee.

The Mac build is for Apple silicon and needs macOS 12 or later. It is ad-hoc signed and not notarized, so macOS warns at the first launch. ShellLeap is built with Electron, and Windows and Linux versions are on the same release page.

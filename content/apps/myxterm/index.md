---
name: "MyXterm"
summary: "Keeps SSH, Telnet, serial, RDP and VNC sessions in tabs, with SFTP, tunnels and a saved host list."
category: "Developer tools"
tags:
  - "ssh"
  - "terminal"
  - "sftp"
  - "remote-desktop"
  - "cross-platform"
alternativeTo:
  - "mobaxterm"
  - "termius"
  - "putty"
repository: "https://github.com/adramelech/MyXterm"
website: "https://myxterm.org"
license: "Apache-2.0"
licenseUrl: "https://github.com/adramelech/MyXterm/blob/main/LICENSE"
download: "https://github.com/adramelech/MyXterm/releases/latest"
freeDownload: true
macos: "13"
arch: "both"
notarized: true
homebrew: "adramelech/tap/myxterm"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/adramelech/MyXterm"
  - "https://github.com/adramelech/MyXterm/releases/tag/v0.1.5"
  - "https://myxterm.org"
  - "https://github.com/adramelech/MyXterm/blob/main/README.md"
  - "https://github.com/adramelech/MyXterm/blob/main/CHANGELOG.md"
  - "https://github.com/adramelech/MyXterm/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/adramelech/MyXterm/blob/main/packaging/icon/png/mac-1024.png", "credit": "MyXterm contributors", "license": "Apache-2.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Save a server once in MyXterm, double-click it, and a terminal opens in a tab with a strip above it naming the host you are typing into. Hosts carry a label such as PROD, STG or LAB, and a production session is marked on the strip, the tab and the status bar. That strip cannot be hidden.

- SSH works through the system's OpenSSH or a built-in engine that handles passwords, one-time codes, keys and jump hosts.
- A Files panel follows the connection of the current tab, and a two-panel view copies between machines.
- RDP and VNC desktops open in tabs beside the terminals, as do serial, Telnet and mosh sessions.
- Port forwards can belong to a session or run on their own.
- Saved sessions import from MobaXterm, PuTTY, SecureCRT and `~/.ssh/config`.

MobaXterm has no Mac version, which is the gap this fills. Compared with Termius, there is no account and no cloud copy of your hosts: passwords stay in the macOS Keychain.

A preview feature lets coding agents ask to run commands on saved hosts. It is off by default, waits for your approval of every command and never accepts production sessions.

This is early software. Version 0.1.5 lists its known limitations in the changelog, and the project says nobody outside it has audited its security. Preview builds appear on the release page every few days, so take the release marked latest. The Mac downloads are separate for Apple silicon and Intel, signed and notarized, and need macOS 13 or later.

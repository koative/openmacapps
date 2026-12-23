---
name: "Motty"
summary: "Puts SSH terminals, an SFTP file panel, port forwards and VNC or RDP desktops in one window, with an optional AI assistant."
category: "Developer tools"
tags:
  - ssh
  - sftp
  - terminal
  - remote-desktop
  - file-transfer
  - cross-platform
alternativeTo:
  - termius
  - mobaxterm
  - microsoft-remote-desktop
repository: "https://github.com/t8y2/motty"
website: "https://motty.page"
license: "Apache-2.0"
licenseUrl: "https://github.com/t8y2/motty/blob/main/LICENSE"
download: "https://github.com/t8y2/motty/releases/latest"
macos: "12"
arch: both
notarized: true
homebrew: "motty"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/t8y2/motty"
  - "https://github.com/t8y2/motty/blob/main/LICENSE"
  - "https://github.com/t8y2/motty/releases/tag/v0.4.62"
  - "https://motty.page"
assets:
  - path: ./assets/icon.png
    source: https://github.com/t8y2/motty/blob/main/website/public/icon-512.png
    credit: "Motty contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Motty opens SSH sessions in tabs and keeps the tools around them in the same window: an SFTP file panel beside the shell, saved port forwards and VNC or RDP desktops. You save hosts once with groups, tags and colours, or import them from an OpenSSH config, PuTTY, MobaXterm and other clients.

- Split a pane to watch the host's CPU, memory, disk and network next to the shell that is using them.
- Local, remote, SOCKS5 and HTTP CONNECT forwards are saved as rules and stop with the SSH tab that owns them.
- A host can carry its terminal over Mosh, so the session survives Wi-Fi and VPN changes.
- VNC and RDP can connect through an SSH host when the server only listens on its own loopback.
- An optional AI assistant reads the terminal, and any command it wants to run waits for your approval.

Host keys are checked before a credential is sent. Saved passwords sit in an AES-256-GCM vault whose key is kept in the macOS Keychain. Motty has no analytics, and its update check stays off until you turn it on.

Termius syncs hosts through its own cloud account. Motty instead syncs encrypted records through WebDAV, S3-compatible storage or a GitHub Gist that you supply, and it covers MobaXterm's mix of shell, files and remote desktops on a Mac. Version 0.4.62 has separate Apple silicon and Intel builds, both notarized, and needs macOS 12 or later.

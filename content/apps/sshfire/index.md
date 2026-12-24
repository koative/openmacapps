---
name: "SSHFire"
summary: "Desktop SSH client with tabbed and split terminals, an SFTP panel that follows the shell, and passphrases kept in the Keychain."
category: "Developer tools"
tags:
  - ssh
  - terminal
  - sftp
alternativeTo:
  - termius
repository: "https://github.com/aralozaltin/sshfire"
website: "https://github.com/aralozaltin/sshfire"
license: "MIT"
licenseUrl: "https://github.com/aralozaltin/sshfire/blob/main/LICENSE"
download: "https://github.com/aralozaltin/sshfire/releases/latest"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/aralozaltin/sshfire"
  - "https://github.com/aralozaltin/sshfire/blob/main/LICENSE"
  - "https://github.com/aralozaltin/sshfire/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/aralozaltin/sshfire/releases/download/v0.1.9/SSHFire-macOS-AppleSilicon.dmg"
    credit: "SSHFire contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Command-K to quick-connect with `user@host:port`, or double-click a saved server organized in searchable folders. SSHFire opens terminals in tabs with side-by-side, stacked, and grid layouts, plus a local terminal. An SFTP panel follows your shell's working directory on Linux and macOS servers, uploads by pasting from Finder, downloads by copying up to 100 MB, and has a built-in editor for remote files. Live metrics cover Linux servers, alongside MultiExec, session logging, and local, SOCKS5, and remote port forwards.

On first launch, macOS may ask you to confirm the app: choose Open Anyway in System Settings, or remove the quarantine flag. Homebrew skips that prompt. Separate DMGs target Apple silicon and Intel Macs, and Windows and Linux builds are also published.

Sign-in supports passwords, key files, SSH agents, two-factor prompts, and jump hosts, with host-key verification that refuses changed keys. Unlike Termius, SSHFire stores passwords and passphrases in the macOS Keychain instead of files. Import hosts from `~/.ssh/config`, and export server lists as JSON, optionally wrapped in a passphrase-encrypted backup.

At startup, SSHFire checks over HTTPS for new releases and verifies updates against a built-in public key before installing. You can switch automatic checks off in Settings.

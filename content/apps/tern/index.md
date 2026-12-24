---
name: "tern"
summary: "Manages SSH hosts in a Mac client with SFTP, split panes, snippets, port forwards and password-manager integration."
category: "Developer tools"
tags:
  - ssh
  - sftp
  - terminal
  - developer-utilities
alternativeTo:
  - termius
repository: "https://github.com/your-moon/tern"
website: "https://tern.carrot-soft.tech"
license: "GPL-3.0"
licenseUrl: "https://github.com/your-moon/tern/blob/main/LICENSE"
download: "https://github.com/your-moon/tern/releases/latest"
macos: "11"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/your-moon/tern"
  - "https://github.com/your-moon/tern/blob/main/LICENSE"
  - "https://github.com/your-moon/tern/releases/download/v0.1.3/tern-0.1.3-macos-arm64.dmg"
  - "https://tern.carrot-soft.tech"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/your-moon/tern/releases/download/v0.1.3/tern-0.1.3-macos-arm64.dmg"
    credit: "tern contributors"
    license: "Apache-2.0 (Material Design Icons bird glyph, Pictogrammers); trademarks retained"
---

Press `⌘\` at a sudo prompt to fill a password from your SSH key, a password-manager command or the built-in vault. tern never types a password on its own. Written in Rust on Zed's GPUI, it matches Termius on saved hosts, SFTP browsing, split panes, snippets and port forwards while running as one small native process with no account or subscription. You can import hosts from `~/.ssh/config`, jump through ProxyJump chains, broadcast input to selected tabs, and reconnect automatically after network drops.

Hosts, snippets and settings sync automatically to a private Git repository you own, encrypted on your Mac first with age. The repository sees only `.age` files and a metadata file containing a hash and timestamp. Secrets stay in the age-encrypted vault or your password manager, never in logs. A changed host key stops the connection and shows the exact `ssh-keygen -R` line to fix one you trust.

On macOS, the release DMG is Apple silicon only, signed and notarized, and the bundle declares macOS 11.0 or later. You can also install via Homebrew. Windows and Linux builds exist as untested previews on the releases page. tern is licensed under GPL-3.0.

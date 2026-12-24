---
name: "fob"
summary: "Keeps SSH and Git signing keys in the Secure Enclave and asks for Touch ID, naming the destination, before each use."
category: "Privacy & security"
tags:
  - ssh
  - security
  - git
  - menu-bar
repository: https://github.com/olivierzol/fob
website: https://getfob.app
license: "AGPL-3.0"
licenseUrl: https://github.com/olivierzol/fob/blob/main/LICENSE
download: https://github.com/olivierzol/fob/releases
macos: "13"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/olivierzol/fob
  - https://github.com/olivierzol/fob/blob/main/LICENSE
  - https://github.com/olivierzol/fob/releases
  - https://getfob.app
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/olivierzol/fob/main/Resources/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "olivierzol and fob contributors"
    license: "AGPL-3.0 repository asset; fob name and icon retained by the author"
---

Run ssh or git push and approve with Touch ID, Apple Watch, or your password instead of a key file in `~/.ssh`. The app generates P-256 keys inside your Mac's Secure Enclave, so nothing usable sits on disk and nothing can be copied.

You manage keys through a menu bar app and a matching `fob` command-line tool that share `~/.fob`. Both use the same destination-aware prompt, naming the verified host before you touch the sensor. `fob setup` adds new hosts. `fob adopt` moves existing servers and Git hosts over, next to your old key, until you retire it.

- Per-host pinning blocks a key when the destination does not match.
- Opt-in touch reuse lets one approval cover up to 300 seconds of repeated Git or rsync calls.
- Commit signing runs through a `gpg.ssh.program` wrapper so only Git signing requests reach fob, with optional namespace limits.
- A read-only SSH checkup flags unencrypted keys and risky config rules. A hash-chained log records decisions.

The app requires macOS 13 and installs through its Homebrew cask. The notarized release stores key policies as files in `~/.fob/keys` rather than Keychain. Pinning and SSH touch reuse require OpenSSH 8.9 or newer, and fob cannot import existing keys. Because enclave keys cannot be exported, register a backup key so losing your Mac does not lock you out.

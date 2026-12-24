---
name: "Smack"
summary: "Shows live load, security settings, startup items, Git projects and AI coding-agent sessions on your Mac in a notch panel."
category: "Utilities"
tags:
  - system-monitor
  - system-monitoring
  - security
  - coding-agents
  - developer-utilities
  - notch
  - menu-bar
repository: "https://github.com/alvagante/smack"
website: "https://github.com/alvagante/smack"
license: "MIT"
licenseUrl: "https://github.com/alvagante/smack/blob/v1.3.0/LICENSE"
download: "https://github.com/alvagante/smack/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "alvagante/tap/smack"
featured: false
added: "2026-12-13"
verified: "2026-12-13"
sources:
  - "https://github.com/koative/openmacapps/issues/119"
  - "https://github.com/alvagante/smack"
  - "https://github.com/alvagante/smack/blob/v1.3.0/LICENSE"
  - "https://github.com/alvagante/smack/releases/tag/v1.3.0"
  - "https://github.com/alvagante/smack/blob/v1.3.0/.github/workflows/release.yml"
  - "https://github.com/alvagante/smack/blob/v1.3.0/Sources/Smack/IPLookup.swift"
  - "https://github.com/alvagante/homebrew-tap/blob/main/Casks/smack.rb"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Smack summary window with CPU, GPU, memory, network and disk activity graphs for a Mac mini."
    source: "https://github.com/alvagante/smack/blob/fd58ecae7c9e1bce2434820bf0f00ab8bb29374b/docs/Smack.png"
    credit: "Smack contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/alvagante/smack/releases/download/v1.3.0/Smack-v1.3.0-macOS-arm64.zip
    credit: Smack contributors
    license: MIT; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/alvagante/smack/blob/fd58ecae7c9e1bce2434820bf0f00ab8bb29374b/docs/Smack.png"
    credit: "Smack contributors"
    license: "MIT (repository license); upstream project screenshot, trademarks retained"
icon: ./assets/icon.png
---

Smack opens a panel from the notch or its menu bar icon and shows what your Mac is doing right now. CPU, GPU, memory, disk, network, battery and temperature each have charts that reach back a week. Click a busy app to see its open files, network connections, threads and a live tail of its logs. A setting turns the panel into a standard window with a Dock icon.

Load figures are only one part of it:

- Security pages list login items, launch agents and daemons, listening ports, and whether FileVault and System Integrity Protection are on. A saved baseline later shows what has changed, or how two Macs differ.
- Projects finds Git repositories in folders you choose and shows their status, history, local dev servers and Docker Compose containers. Docker and Homebrew can be managed from the same window.
- AI agents lists running Claude Code, Codex and OpenCode sessions with their resource use, and replays prompts, commands, tool calls and diffs on a timeline built from the local session files.
- A disk usage map, installed apps with their sizes, and local alerts for thresholds or new listeners sit alongside.
- A `smack` command-line tool prints JSON or CSV, and Shortcuts actions and `smack://` links cover automation.

Version 1.3.0 requires macOS 15 or later and runs only on Apple silicon. The download carries a Developer ID signature and Apple's notarization. Smack asks for Screen Recording and Accessibility. Seeing other users' processes is optional and installs a privileged helper as a system launch daemon.

Monitoring data and history stay on the Mac, and nothing is looked up online by default. The IP and file lookups on IPinfo, AbuseIPDB, VirusTotal, Shodan and similar services open those sites in your browser only when you click one, which sends them the address or the file's SHA-256 hash. A separate button searches Google for a program's name.

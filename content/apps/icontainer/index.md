---
name: "iContainer"
summary: "Wraps Apple's container CLI to manage containers, images, logs, stats and shells."
category: "Developer tools"
tags:
  - containers
  - virtualization
  - monitoring
repository: "https://github.com/nico81/iContainer"
website: "https://github.com/nico81/iContainer"
license: "MIT"
licenseUrl: "https://github.com/nico81/iContainer/blob/main/LICENSE"
download: "https://github.com/nico81/iContainer/releases/latest"
macos: "26"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/nico81/iContainer"
  - "https://github.com/nico81/iContainer/blob/main/LICENSE"
  - "https://github.com/nico81/iContainer/releases/latest"
assets:
  - path: ./assets/icon.png
    source: https://github.com/nico81/iContainer/releases/download/v2.6.0/iContainer-v2.6.0.dmg
    credit: iContainer contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

You manage Apple's Linux containers and container machines from one window instead of typing every `container` command by hand. The app wraps the official CLI to create, start, stop, edit, and delete containers and VMs. Containers have info, stats, logs, and a shell that persists across tabs or opens in Terminal.app; machines have info, shell, and logs tabs. You can pull images, drag files between volumes and Finder, and delete anonymous volumes with their container. If you have Docker installed locally, the app imports images, clones container settings without changing Docker, and runs basic Compose projects.

The app requires macOS 26 or later on Apple silicon, plus Apple's `container` CLI. If the CLI is missing, the welcome screen downloads the signed package, verifies it, and installs it through macOS's administrator prompt. Apple Intelligence is optional. Apple Intelligence is only needed for the Explain button on logs. The developer calls the app a hobby project written with Claude Code and advises against running it anywhere important.

Containers can reach each other by name after you add a DNS domain to `~/.config/container/config.toml`, restart the service, and run a one-time `sudo` command. Builds through 2.1.1 were unnotarized. Newer releases open without Gatekeeper warnings. On-device log explanations use Apple's Foundation Models, so logs never leave your Mac and need no cloud account or API key. Sparkle checks in the background for signed app updates and waits for your confirmation before installing.

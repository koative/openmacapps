---
name: "Vibe Notch"
summary: "Shows Claude Code sessions in a notch overlay, with live status, chat history and approve-or-deny permission prompts."
category: "Developer tools"
tags:
  - notch
  - coding-agents
  - menu-bar
repository: https://github.com/farouqaldori/vibe-notch
website: https://github.com/farouqaldori/vibe-notch
license: "Apache-2.0"
licenseUrl: https://github.com/farouqaldori/vibe-notch/blob/main/LICENSE.md
download: https://github.com/farouqaldori/vibe-notch/releases
macos: "15.6"
freeDownload: true
homebrew: "vibe-notch"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/farouqaldori/vibe-notch
  - https://github.com/farouqaldori/vibe-notch/blob/main/LICENSE.md
  - https://github.com/farouqaldori/vibe-notch/releases
  - https://formulae.brew.sh/cask/vibe-notch
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/farouqaldori/vibe-notch/main/ClaudeIsland/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Farouq Aldori and Vibe Notch contributors"
    license: "Apache-2.0 repository asset; trademarks retained"
---

When Claude Code asks to run a tool, an animated overlay expands from your MacBook notch with approve and deny buttons. You answer there without switching to the terminal. The app tracks multiple Claude Code CLI sessions live and renders full chat histories with Markdown.

On first launch, Vibe Notch installs hooks into `~/.claude/hooks/` that send session state back to the app over a local Unix socket. After installation, it checks for updates automatically. You need macOS 15.6 or later and the Claude Code CLI. Earlier releases used the name Claude Island, and building from source still uses the `ClaudeIsland` Xcode scheme.

Vibe Notch sends anonymous usage events to Mixpanel for app launches and new sessions. Launch events include app version, build number, and macOS version. The developer says no personal data or conversation content is collected.

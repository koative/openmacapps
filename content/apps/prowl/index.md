---
name: "Prowl"
summary: "Terminal app for running several AI coding agents in parallel, with a view of which ones are blocked or finished."
category: "Developer tools"
tags:
  - coding-agents
  - terminal
  - terminal-emulator
  - git
repository: "https://github.com/onevcat/Prowl"
website: "https://prowl.cat/"
license: "FSL-1.1-ALv2"
sourceAvailability: "source-available"
licenseNotes: "FSL-1.1-ALv2: you may use, change and redistribute Prowl for any purpose except a Competing Use, meaning a commercial product or service that substitutes for Prowl or offers substantially similar functionality. Each release becomes available under the Apache-2.0 license two years after it is published. No trademark rights are granted."
licenseUrl: "https://github.com/onevcat/Prowl/blob/main/LICENSE"
download: "https://github.com/onevcat/Prowl/releases/latest"
macos: "26"
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/onevcat/Prowl"
  - "https://github.com/onevcat/Prowl/blob/main/LICENSE"
  - "https://github.com/onevcat/Prowl/releases"
  - "https://prowl.cat/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/onevcat/Prowl/main/App/Sources/Assets.xcassets/AppIcon.appiconset/appicon-macOS-Dark-512x512@1x.png"
    credit: "Prowl contributors"
    license: "FSL-1.1-ALv2; upstream app icon, trademarks retained"
---

Run Claude Code, Codex, Gemini CLI, and other AI coding agents across separate git worktrees in one terminal window built on libghostty. Canvas lays out each tab as a live card where you can broadcast commands to selected cards, and Shelf lines up worktrees as spines you flip from the keyboard. Active Agents and optional Agent Island flag blocked, done, working, or idle sessions, with notifications when an agent needs input.

Prowl needs macOS 26 or later. Remote projects rely on key-based SSH from your config or agent, so hosts asking for a password or code are not supported yet. If you use Sync for profile colors, update every Mac first because older versions remove the color on edit.

Agent profiles save launch presets, environment variables, and dedicated homes, while built-in workflows coordinate multi-agent review loops and handoffs. A `prowl` CLI, installed from Settings, lets scripts and agents read panes, send keystrokes, launch helper tabs, and link bundled skills.

For hosts reached inside `ssh`, Prowl asks before opening a separate read-only SSH connection to detect agents, including inside tmux. Sync shares chosen instructions and skills for Codex and Claude Code profiles with a Dedicated Home, while sign-ins and sessions stay on each Mac. Optional Prowl Mirror pairing connects an iPhone or iPad over your local network or VPN with no account. Releases are notarized, auto-update with Sparkle, and include English and Simplified Chinese.

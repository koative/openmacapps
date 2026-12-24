---
name: "BentoTerm"
summary: "Terminal app that runs several CLI coding agents side by side on tmux and shows the state of each pane."
category: "Developer tools"
tags:
  - terminal
  - coding-agents
  - ssh
repository: "https://github.com/NovaShang/BentoTerm"
website: "https://bentoai.dev/term"
license: "Apache-2.0"
licenseUrl: "https://github.com/NovaShang/BentoTerm/blob/main/LICENSE"
download: "https://github.com/NovaShang/BentoTerm/releases/latest"
maintenance: "unmaintained"
maintenanceNote: "The latest release is marked as the final one; the developer no longer maintains the app."
macos: "27"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/NovaShang/BentoTerm"
  - "https://github.com/NovaShang/BentoTerm/blob/main/LICENSE"
  - "https://github.com/NovaShang/BentoTerm/releases/latest"
  - "https://bentoai.dev/term"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/NovaShang/BentoTerm/main/BentoTermMac/Resources/Assets.xcassets/AppIcon.appiconset/icon_1024.png"
    credit: "BentoTerm contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Keep several CLI coding agents open in one window while each pane reports its state through tmux. BentoTerm attaches to real tmux control-mode sessions and renders panes with libghostty. Switch between Parallel and Focus layouts to rearrange actual tmux panes, so other tmux clients see the same layout. Printed paths open with syntax highlighting and jump-to-line, while PDFs, images, and other documents open via Quick Look. Hold right-click on a pane for push-to-talk voice input biased by visible scrollback text. Release notes also list Command-I to open the Voice Composer.

BentoTerm is no longer actively maintained; the latest release is marked final. It requires macOS 27 or later on Apple silicon. The Mac app bundles tmux for local use and rides system OpenSSH for remote hosts, which only need sshd and tmux.

Pane colors only appear after a program sets the @bento_state tmux option, such as through the README's hooks for Claude Code or Codex. In Codex, open /hooks to review and trust the hooks once, and again after you change them. Claude Code does not run a hook when you press Esc, so a pane stays blue until your next prompt or tool call.

The app needs no account and sends no telemetry, and terminal output stays on your machines over plain SSH. With SenseVoice, voice audio stays local. Apple's speech engine may use Apple's servers depending on language, and Qwen sends audio to DashScope using your own API key.

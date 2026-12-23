---
name: "Lokyr"
summary: "Runs a terminal whose tabs, splits, search and command palette are plugins that you can switch off or add to."
category: "Developer tools"
tags:
  - terminal-emulator
  - terminal
  - plugins
  - tabs
  - coding-agents
  - ssh
alternativeTo:
  - terminal
repository: https://github.com/sephiroth74/lokyr
website: https://lokyr.dev
license: "MIT"
licenseUrl: https://github.com/sephiroth74/lokyr/blob/main/LICENSE
download: https://github.com/sephiroth74/lokyr/releases/latest
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: sephiroth74/tap/lokyr
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/sephiroth74/lokyr
  - https://github.com/sephiroth74/lokyr/blob/main/LICENSE
  - https://github.com/sephiroth74/lokyr/releases/tag/v1.9.1
  - https://lokyr.dev
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/sephiroth74/lokyr/releases/download/v1.9.1/Lokyr-1.9.1.dmg
    credit: Lokyr contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Lokyr keeps its core small and builds the rest from plugins. The tab bar, split panes, search and the command palette are all plugins, so leaving one out gives you a terminal without it.

Other people's plugins are scripts that run in a sandbox. Each one declares what it wants to reach, such as the clipboard, files or the network. You see that list when you install it with Sleip, the included package manager, and the app asks again at first use.

- Tabs show whether an AI agent such as Claude Code or Codex is working, waiting or done.
- Finished commands are marked as good or failed, and you can jump from prompt to prompt.
- A quick terminal slides in from any edge of the screen with a global key.
- Windows and panes of a tmux session can appear as native tabs and splits.
- Images show inline, with part of kitty's graphics protocol still missing.

Settings live in a text file that takes effect when you save it, and there is a settings window as well. Apple's Terminal has tabs and profiles but no plugins, no inline images and no quick terminal.

The code is Rust with a Metal renderer, and the interface is in English and Italian. The project publishes its speed measurements, including the ones where it is not first.

The requirements are high: version 1.9.1 runs only on macOS 26 or later with Apple silicon. It is signed, notarized and updates itself.

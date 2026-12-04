---
name: "Volant"
summary: "Launches apps and finds files from one shortcut, with a calculator, clipboard history, notes and sandboxed extensions."
category: "Productivity"
tags:
  - launcher
  - clipboard
  - snippets
  - notes
  - coding-agents
alternativeTo:
  - raycast
  - alfred
repository: https://github.com/mysticcoders/volant
website: https://usevolant.com
license: "MIT"
licenseUrl: https://github.com/mysticcoders/volant/blob/main/LICENSE
download: https://github.com/mysticcoders/volant/releases/latest
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "mysticcoders/tap/volant"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/mysticcoders/volant", "https://github.com/mysticcoders/volant/blob/main/LICENSE", "https://github.com/mysticcoders/volant/blob/main/README.md", "https://github.com/mysticcoders/volant/blob/main/docs/security-posture.md", "https://github.com/mysticcoders/volant/releases/tag/v0.4.9", "https://usevolant.com", "https://github.com/mysticcoders/homebrew-tap/blob/main/Casks/volant.rb", "https://www.raycast.com/"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/mysticcoders/volant/blob/main/Volant/Resources/Assets.xcassets/AppIcon.appiconset/icon_256x256@2x.png
    credit: Volant contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Volant opens a search bar from a keyboard shortcut. Type a few letters to launch an app, and its fuzzy search learns which result you pick for each query.

The same bar answers small questions inline. Type `12% of 840`, `5 km in mi` or `3pm Lisbon in Tokyo` and press Return to copy the answer.

- File and contact search, today's calendar, per-app hotkeys and aliases.
- Snippets, quicklinks and emoji search.
- Markdown notes kept as plain files, and clipboard history encrypted with a key in your Keychain.
- Switches for audio devices, volume, Wi-Fi and Bluetooth, and a list of the local dev servers you are running.
- A view of Claude Code and Codex sessions that are waiting on you, through the Herdr or Rex tools, and ACP conversations from the bar.

Extensions come from a signed catalog with entries such as Hacker News, GitHub and Weather. Each one is a WebAssembly module running in its own sandboxed helper, and it reaches only the hosts you approve.

Raycast is the closest commercial match, and Volant can import snippets, quicklinks, aliases, hotkeys and notes from a Raycast export. The real difference is the sandbox: Volant's main app runs without network access, and anything that needs the network goes through a separate helper. Alfred users will find the same launcher and clipboard basics, with WebAssembly extensions in place of workflows.

Version 0.4.9 needs macOS 15 or later on Apple silicon, and it is signed and notarized, with updates through Sparkle.

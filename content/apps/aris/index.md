---
name: "Aris"
summary: "AI assistant in the MacBook notch that you talk or type to, and that asks before it acts on your apps and files."
category: "AI"
tags:
  - notch
  - agents
  - claude-code
  - dictation
  - automation
repository: "https://github.com/LumenJSN/Aris"
website: "https://arismac.app"
license: "Apache-2.0"
licenseUrl: "https://github.com/LumenJSN/Aris/blob/main/LICENSE"
download: "https://github.com/LumenJSN/Aris/releases/latest"
macos: "14"
arch: both
notarized: false
homebrew: "lumenjsn/tap/aris"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/LumenJSN/Aris"
  - "https://github.com/LumenJSN/Aris/blob/main/LICENSE"
  - "https://github.com/LumenJSN/Aris/releases/tag/v1.3.4"
  - "https://arismac.app"
  - "https://github.com/LumenJSN/homebrew-tap/blob/main/Casks/aris.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/LumenJSN/Aris/blob/main/Aris/Assets.xcassets/AppIcon.appiconset/AppIcon-512@1x.png
    credit: Aris contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Aris puts an AI assistant in the MacBook's notch. Hold ⌥ Space and speak, or click the notch and type, and the answer appears there. When a request would write, send or delete something, a confirm card shows exactly what will happen, and you edit it, accept it or cancel.

The model behind it is your choice. You can sign in to Claude Code, Codex or Antigravity, add an API key, or point it at a local model, and every feature works with each of them.

- It reads and works with Messages, Mail, Notes, Calendar, Reminders, Contacts and Finder, and can convert, merge or move files with an undo.
- Other apps are operated by its own computer-use engine, in the background where the app allows it.
- You can ask about what is on screen, circle an area with a gesture, or pick windows to ask about.
- Holding the right ⌥ key dictates into any app, with a learned dictionary.
- Skills in the Agent Skills format made for Claude Code or Codex work unchanged, and each one stays off until you turn it on.

Side panels in the notch hold history, usage, to-dos and the calendar. Macs without a notch can run it too. The README is blunt about the risk: Aris reads messages, mail and files, and it is a personal project with no warranty.

The Universal app runs on Apple silicon and Intel Macs with macOS 14 or later, though the glass look needs macOS 26. It is signed with the project's own self-signed certificate and is not notarized, so you allow it once in Privacy & Security. From version 1.3 it updates itself through Sparkle.

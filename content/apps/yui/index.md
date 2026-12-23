---
name: "YUI"
summary: "Puts an animated 3D character on your windows as the face and voice of an AI agent you already run."
category: "AI"
tags:
  - agents
  - ai-agent
  - desktop-pet
  - animation
  - fun
repository: "https://github.com/yw0nam/YUI"
website: "https://yw0nam.github.io/YUI/"
license: "PolyForm-Noncommercial-1.0.0"
sourceAvailability: "source-available"
licenseNotes: "PolyForm Noncommercial 1.0.0 covers the project's own code: personal use, study, research, hobby projects and nonprofit work may use, change and share it. Commercial use is not permitted. The bundled motion files and the voice detection model carry their own licences. This is not an open-source licence."
licenseUrl: "https://github.com/yw0nam/YUI/blob/main/LICENSE"
download: "https://github.com/yw0nam/YUI/releases/latest"
freeDownload: true
macos: "11"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/yw0nam/YUI"
  - "https://github.com/yw0nam/YUI/blob/main/LICENSE"
  - "https://github.com/yw0nam/YUI/releases/tag/v0.8.1"
  - "https://yw0nam.github.io/YUI/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/yw0nam/YUI/blob/main/src-tauri/icons/icon.icns
    credit: YUI contributors
    license: PolyForm-Noncommercial-1.0.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

YUI gives a chat model a body on your desktop. An animated character stands on the top edge of your windows, walks along them, follows the pointer and answers in a small chat window with matching expressions and gestures.

- Characters are VRM models, so you can load your own. Up to four can be on screen.
- Press `/` or Command+Shift+Y to talk to one of them, or type `@name` in the shared chat.
- She can speak first, at set times or after you have been idle, and you decide how often.
- Speech in both directions works once you connect a voice server and a recognition server.
- Plugins add tools, such as a browser for looking things up.

The character has no intelligence of its own. It connects to OpenClaw or Hermes Agent, or to any server that follows the OpenAI chat format, including one running on your own computer. Without such a backend she appears and says she is not connected.

Some details deserve attention. API keys are saved as plain text on the disk. A log of the apps and window titles you had in front is kept for 14 days, and that context can reach the model. Sharing the screen is off by default. Plugins run as ordinary programs with your rights, so install only those you trust.

Version 0.8.1 is ad-hoc signed and not notarized, and it has to be allowed in Privacy & Security at first launch. It needs an Apple silicon Mac with macOS 11 or later and Safari 16.

---
name: "Holler"
summary: "Announces messages from AI agents with a chime, a spoken voice and large type across the screen."
category: "Utilities"
tags:
  - notifications
  - text-to-speech
  - coding-agents
  - mcp
  - menu-bar
repository: "https://github.com/Fermium/holler"
website: "https://fermium.ltd.uk/apps/holler/"
license: "MIT"
licenseUrl: "https://github.com/Fermium/holler/blob/main/LICENSE"
download: "https://github.com/Fermium/holler/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "fermium/tap/holler"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/Fermium/holler"
  - "https://github.com/Fermium/holler/blob/main/LICENSE"
  - "https://github.com/Fermium/holler/releases/tag/v0.1.0"
  - "https://fermium.ltd.uk/apps/holler/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Fermium/holler/blob/main/docs/screenshots/icon-512.png
    credit: Holler contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

When a coding agent finishes or needs you, Holler makes sure you notice. It pauses your music, raises the volume, plays a chime, reads the message aloud and shows it in big letters over everything else. Afterwards the music and the volume go back to where they were.

Agents send messages through MCP, and scripts can use a local web address. A message can carry a title, a voice, a volume and a length of time, or stay on screen until you click it. Several messages wait in a queue and never overlap.

The settings cover how loud it gets:

- The volume rises to 70 percent by default and is never lowered.
- Muted sound is switched on for the message.
- Chimes include five of its own, the macOS alert sounds and none at all.
- The voice is Kokoro, which runs on the Mac, or any Apple voice.

The volume setting deserves a look before a meeting or with headphones on, because an agent decides when to speak.

Setting it up takes one Terminal command for Claude Code. The app listens on this Mac only, and every request needs a key that is kept in a file in your Library folder. Music and Spotify are paused through Apple's Automation permission, which macOS asks for once per app. Browsers and video players receive the system's pause command.

This is the first version, 0.1.0. The voice model is part of the download, which is therefore about 100 MB. Holler needs an Apple silicon Mac with macOS 26 or later and is notarized by Apple.

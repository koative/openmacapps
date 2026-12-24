---
name: iMCP
summary: "Connects AI assistants to your Messages, Contacts, Calendar, Reminders, and other Mac apps via MCP."
category: AI
tags:
- contacts
- calendar
- reminders
- messaging
- menu-bar
repository: https://github.com/mattt/iMCP
website: https://github.com/mattt/iMCP
license: MIT
licenseUrl: https://github.com/mattt/iMCP/blob/main/LICENSE.md
download: https://github.com/mattt/iMCP/releases
macos: "15.3"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
- https://github.com/mattt/iMCP
- https://github.com/mattt/iMCP/blob/main/LICENSE.md
- https://github.com/mattt/iMCP/releases
assets:
- path: ./assets/icon.png
  source: https://raw.githubusercontent.com/mattt/iMCP/main/App/Assets.xcassets/AppIcon.appiconset/Icon-macOS-256x256.png
  credit: Mattt
  license: MIT repository asset; iMCP name and icon retained by the author
---

When you want an AI assistant to read your personal Mac data, iMCP runs a local Model Context Protocol server from the menu bar. It connects to clients like Claude Desktop, the ChatGPT desktop app, and local llama.cpp models. You toggle services individually, covering Calendar, Contacts, Reminders, Notes, Mail, Messages, Phone, Voicemail, Voice Memos, Files, Photos, Music, Maps, Location, Weather, Shortcuts, and Home. Only Maps starts enabled, and macOS asks for permission separately as you turn on each service.

Separate switches let you block tools that edit or delete data, and you can also disable individual tools. Any request to place a call, capture media, or run a shortcut requires confirmation each time. The app verifies connecting apps by code signature or issues a credential stored as a hash in your Keychain. Still, any unsandboxed software running under your user account can reach iMCP through a trusted client.

It requires macOS 15.3 or later and must remain open while clients connect. Home control needs a helper app built with your own Apple Developer account. Adding Apple Music catalog items requires a subscription with Sync Library enabled, while reading Mail and using Voice Memos require folder access.

The developer says iMCP does not collect or store your data. Cloud clients like Claude and ChatGPT do send tool call data off your Mac, so use a local model with llama.cpp to keep data on device.

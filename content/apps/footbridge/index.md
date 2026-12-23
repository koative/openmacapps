---
name: "Footbridge"
summary: "Gives AI assistants access to Messages, Mail, Calendar, Notes and other Apple apps, one assistant and one app at a time."
category: "AI"
tags:
  - mcp
  - agents
  - automation
  - menu-bar
  - calendar
  - email
  - messaging
repository: "https://github.com/mrahmadt/footbridge"
website: "https://github.com/mrahmadt/footbridge"
license: "Apache-2.0"
licenseUrl: "https://github.com/mrahmadt/footbridge/blob/main/LICENSE"
download: "https://github.com/mrahmadt/footbridge/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/mrahmadt/footbridge"
  - "https://github.com/mrahmadt/footbridge/blob/main/LICENSE"
  - "https://github.com/mrahmadt/footbridge/releases/tag/v0.2.1"
  - "https://github.com/mrahmadt/footbridge/blob/main/docs/permissions-and-privacy.md"
  - "https://github.com/mrahmadt/footbridge/blob/main/docs/clients.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/mrahmadt/footbridge/blob/main/Native/Resources/AppIcon.icns
    credit: Footbridge contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Connect Claude, ChatGPT or another MCP client to Footbridge, and you can ask it to check your calendar, find an email or text someone. The app sits in the menu bar and passes those requests to the Apple apps on your Mac.

It covers Messages, Mail, Calendar, Reminders, Notes, Contacts, Shortcuts, iCloud Drive, Maps, Weather and your location. Each assistant gets its own key, and every app starts switched off for it. You choose Read Only or Full Access per app, and can revoke a key at any time.

Several limits are built in:

- New mail is saved as a draft unless the assistant is told to send it.
- Deleted mail, files and notes stay recoverable. Deleted reminders and cancelled events do not.
- iCloud Drive access covers only the folders you pick.
- It cannot move the pointer, type or take screenshots.

Footbridge reads the Messages and Mail databases directly, so those two need Full Disk Access. Whatever an assistant reads goes to the company that runs it. A message or email can also contain text written to mislead an assistant, which is a reason to keep sending rights narrow.

Claude Desktop, Visual Studio Code and Cursor connect with one click. ChatGPT needs a public address, which Footbridge can open through Tailscale Funnel; that stays off until you turn it on.

Version 0.2.1 is a universal build for Apple silicon and Intel, notarized by Apple, and needs macOS 14 or later. It updates itself from GitHub.

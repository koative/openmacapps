---
name: "Notchi"
summary: "Chats with AI from the Mac notch or menu bar in one ongoing thread, with memory, reminders and connected apps."
category: "AI"
tags: ["notch", "menu-bar", "notes", "reminders", "coding-agents"]
repository: "https://github.com/cyrus-cai/notchi"
website: "https://notch.website/"
license: "MIT"
licenseUrl: "https://github.com/cyrus-cai/notchi/blob/master/LICENSE"
download: "https://github.com/cyrus-cai/notchi/releases"
macos: "14"
arch: apple-silicon
notarized: false
homebrew: "cyrus-cai/lofi-lab/notchi"
freeDownload: true
featured: false
added: "2026-10-17"
verified: "2026-12-26"
sources: ["https://github.com/cyrus-cai/notchi", "https://raw.githubusercontent.com/cyrus-cai/notchi/master/README.md", "https://github.com/cyrus-cai/notchi/blob/master/LICENSE", "https://github.com/cyrus-cai/notchi/releases", "https://github.com/cyrus-cai/notchi/releases/tag/v0.9.79", "https://notch.website/", "https://notch.website/pricing", "https://notch.website/privacy", "https://github.com/koative/openmacapps/issues/188"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/cyrus-cai/notchi/master/NotchGlass/Resources/Assets.xcassets/AppIcon.appiconset/icon_256x256%402x.png", "credit": "Cyrus Cai", "license": "MIT; upstream project asset, trademarks retained"}]
screenshots: []
---

Hover the MacBook notch or click the menu bar icon, type a line, and Notchi answers right there, with a web search when the question calls for one. Every question joins the same conversation. The app also keeps notes about you, so later answers can build on earlier ones.

It does more than chat:

- A line with a time in it, such as "call mum tomorrow 9am", becomes an entry in Reminders.
- Capture saves a line as a note.
- Connectors reach Calendar, Mail, Gmail, Slack and other services.
- Code hands a project folder to Codex, Claude Code or Cursor, and the closed notch tracks the task.

Notchi can also run shell commands on your Mac to finish a job. That is on by default.

Conversations and memory are stored on your Mac. You can use Notchi's own models or connect a provider with your own key, and prompts sent with your key go straight to that provider. The developer's server is still involved. At launch the app registers an anonymous account there, without an email or password. By default, emoji reactions also send your messages through it, until you turn them off or pick "Use Your Key" for the decision model. Gmail, Slack and similar connectors run through Composio, a third party that holds their access tokens. API keys are saved in plain text, not in the Keychain. Settings → Audit lists every request.

Copies downloaded and claimed by December 31, 2026 stay free. From 2027 the app needs a license to run, even with your own key: a one-time purchase after a seven-day trial.

Notchi needs macOS 14 or later and Apple silicon. It is not notarized, and its Homebrew cask clears the quarantine flag that would make macOS check it.

---
name: "OwnNotes"
summary: "Edits the Markdown notes on your Nextcloud server, with offline copies and several accounts."
category: "Productivity"
tags:
  - notes
  - note-taking
  - markdown
  - sync
  - self-hosted
  - offline
  - cross-platform
repository: "https://github.com/nks-hub/ownnotes"
website: "https://ownnotes.nks-hub.cz/"
license: "MIT"
licenseUrl: "https://github.com/nks-hub/ownnotes/blob/main/LICENSE"
download: "https://github.com/nks-hub/ownnotes/releases/latest"
freeDownload: true
macos: "12"
arch: both
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/nks-hub/ownnotes"
  - "https://github.com/nks-hub/ownnotes/blob/main/LICENSE"
  - "https://github.com/nks-hub/ownnotes/releases/tag/v0.3.8%2B19"
  - "https://ownnotes.nks-hub.cz/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/nks-hub/ownnotes/blob/main/apps/mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_1024.png
    credit: OwnNotes contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

OwnNotes connects to a Nextcloud server and shows the notes from its Notes app in a Mac window. Write a note here and it appears on the server as a Markdown file, with each category as a folder. You need a Nextcloud account with the Notes app installed, since OwnNotes has no storage of its own.

Notes open as formatted text. Click a paragraph to change it with a toolbar, or open the Markdown source. Checklists, templates, undo and search inside a note are available. Files and voice recordings can be attached.

A copy of everything is kept on the Mac, so you can read and write without a connection. Changes are sent when the server is reachable again. If the same note was edited in two places, OwnNotes shows both versions and lets you decide.

- Several Nextcloud accounts at once, with passwords in the Keychain
- Categories, favorites and saved views
- Filters for notes with attachments, open tasks or unsent changes
- A list and editor side by side

Missing so far are a full backup export, the server's trash and the version history of a note. The project can build in error reports and usage statistics, which have a switch in Settings.

The Mac download is a zip with a notarized app for Apple silicon and Intel, for macOS 12 or later. Matching apps exist for iPhone, Android, Windows and Linux. The interface is in English, Czech and German. OwnNotes is still at version 0.3.

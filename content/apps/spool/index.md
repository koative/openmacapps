---
name: "Spool"
summary: "Reads and sends IMAP and Gmail mail in a keyboard-driven, three-pane window drawn on the GPU."
category: "Internet"
tags:
  - email
  - keyboard-shortcuts
  - search
  - rust
alternativeTo:
  - microsoft-outlook
  - apple-mail
  - superhuman
repository: "https://github.com/wes/spool"
website: "https://joedesigns.com/spool"
license: "MIT"
licenseUrl: "https://github.com/wes/spool/blob/master/LICENSE"
download: "https://github.com/wes/spool/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/wes/spool"
  - "https://github.com/wes/spool/blob/master/LICENSE"
  - "https://github.com/wes/spool/releases/tag/v0.1.17"
  - "https://joedesigns.com/spool"
  - "https://www.microsoft.com/en-us/microsoft-365/outlook/email-and-calendar-software-microsoft-outlook"
assets:
  - path: ./assets/icon.png
    source: https://github.com/wes/spool/releases/download/v0.1.17/Spool-0.1.17.dmg
    credit: Wes Edling
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Spool syncs your mail over IMAP and shows it in three panes you drive from the keyboard: folders, a message list and the reader. It is written in Rust on gpui, the interface toolkit behind the Zed editor, so the window is drawn on the GPU and the only web view is the one that renders HTML mail.

Gmail accounts sign in with Google; any other server takes an app password. Several accounts can share one unified inbox, and full-text search updates the results as you type. There is a command palette, and the settings offer four themes.

- Replies, forwards, attachments, signatures and drafts can be written as plain text or HTML.
- Archive, flag, move and delete go back to the server through a queue that waits out a lost connection.
- An optional Clients window turns your correspondence into a contact book and a sales board.
- Optional AI features use ChatGPT or Claude for writing help, a priority sort and follow-up reminders.

You can try it before adding an account: the first window offers a demo mailbox of 50,000 invented messages, deleted again with one click.

Sync is one-way for now. A message you archive on your phone stays in Spool's inbox, and drafts are not saved to the server's Drafts folder. Outlook brings a calendar and Microsoft 365 accounts into the same window; Spool is a mail client only, and an MIT-licensed one.

The disk image runs on macOS 13 or later on Apple silicon and Intel. It is signed, notarized and updates itself.

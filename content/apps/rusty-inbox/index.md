---
name: "Rusty Inbox"
summary: "Reads and sends mail from IMAP and SMTP accounts in a keyboard-driven client that sorts people ahead of notifications."
category: "Internet"
tags:
  - email
  - keyboard-shortcuts
  - cross-platform
  - privacy
alternativeTo:
  - microsoft-outlook
  - apple-mail
  - superhuman
repository: "https://github.com/karem505/rusty-inbox"
website: "https://aboelmakarem.pro/apps/rusty-inbox"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/karem505/rusty-inbox/blob/main/LICENSE-APACHE"
download: "https://github.com/karem505/rusty-inbox/releases/latest"
macos: "12"
arch: both
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/karem505/rusty-inbox"
  - "https://github.com/karem505/rusty-inbox/blob/main/LICENSE-APACHE"
  - "https://github.com/karem505/rusty-inbox/releases/tag/v0.2.2"
  - "https://github.com/karem505/rusty-inbox/blob/main/LICENSE-MIT"
  - "https://aboelmakarem.pro/apps/rusty-inbox"
  - "https://github.com/karem505/rusty-inbox/blob/main/docs/gmail-oauth.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/karem505/rusty-inbox/blob/main/app/packaging/icons/rusty-inbox-1024.png
    credit: Rusty Inbox contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Rusty Inbox handles mail from IMAP and SMTP accounts such as Gmail, Fastmail, iCloud, Yahoo or your own server. Add an account by its address and most providers are detected; Gmail can use Sign in with Google or an app password. The Smart Inbox puts mail from people first and folds notifications, newsletters and invitations into their own groups.

New mail arrives through IMAP IDLE as soon as the server has it, and servers without IDLE are checked every minute. All accounts can share one inbox. Every action has a key: J and K move, E marks Done, S snoozes, R replies and C composes.

- Undo Send and Send Later through a local outbox that retries failed messages.
- Drafts that sync to the server's Drafts folder, templates and per-account signatures.
- Person cards that list every conversation with someone.
- HTML mail in an isolated, script-free frame.
- Accounts, servers and saved passwords imported from Thunderbird.

An optional assistant proofreads, rewrites, translates, drafts and summarizes through ChatGPT sign-in, OpenAI, Anthropic, OpenRouter, Ollama or another compatible server. It stays off until you turn it on, and you can exclude accounts from it.

Microsoft Outlook bundles mail with calendar and contacts tied to Microsoft accounts. Rusty Inbox covers mail only. Its engine is Rust and its interface is Qt Quick, with mail cached in SQLite on the computer.

The Mac download needs macOS 12 or later, with separate Apple silicon and Intel disk images. The app also runs on Linux and Windows, and the code is under MIT or Apache-2.0.

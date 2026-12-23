---
name: "Drop2Read"
summary: "Adds a Send to Kindle command to the Finder menu and mails the selected books through Apple Mail."
category: "Productivity"
tags:
  - "ebooks"
  - "finder"
  - "email"
  - "documents"
  - "extensions"
repository: "https://github.com/escapism-commits/Drop2Read"
website: "https://escapism-commits.github.io/Drop2Read/"
license: "GPL-3.0"
licenseUrl: "https://github.com/escapism-commits/Drop2Read/blob/main/LICENSE"
download: "https://github.com/escapism-commits/Drop2Read/releases/latest"
freeDownload: true
macos: "15"
arch: "both"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/escapism-commits/Drop2Read"
  - "https://escapism-commits.github.io/Drop2Read/"
  - "https://github.com/escapism-commits/Drop2Read/blob/main/GUIDE.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/escapism-commits/Drop2Read/releases/download/v1.13.0/Drop2Read-1.13.0-229.dmg
    credit: Drop2Read contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Select books in Finder, right-click, and choose Send to Kindle. Drop2Read writes an email in Apple Mail, attaches the files and sends it to your Kindle address in the background. You never see the message, and the app's window can stay closed.

EPUB, PDF, Word, RTF, text, HTML and common image files are accepted. One email holds up to 25 files and 18 MB in total. A larger selection is split over several emails, and the menu tells you how many before you click. A single file over 18 MB, or one in another format, grays out the command for the whole selection.

Setup takes a few minutes, and a wizard leads through it:

- Enter the address your Kindle shows under Your Account.
- Pick the Mail account to send from, and allow Drop2Read to control Mail.
- Approve that sender in your Amazon settings.
- Turn on the Finder extension in System Settings.

Because delivery goes through Amazon's email service, a book can take a while to appear. "Sent" only means that Mail accepted the message. Drop2Read uses the account you already have in Mail, so it never asks for your Amazon password.

The app comes in English and Russian and runs on Apple silicon and Intel Macs with macOS 15 or later. It is ad-hoc signed and not notarized, so macOS blocks it until you allow it in Privacy & Security. After an update, folder permissions may have to be granted again. The project has no connection with Amazon.

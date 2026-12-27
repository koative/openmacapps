---
name: "Drop2Read"
summary: "Sends books from Finder to your Kindle through Gmail or Apple Mail."
category: "Productivity"
tags:
  - "ebooks"
  - "finder"
  - "email"
  - "documents"
  - "extensions"
repository: "https://github.com/escapism-commits/Drop2Read"
website: "https://drop2read.ru/en/"
license: "GPL-3.0"
licenseUrl: "https://github.com/escapism-commits/Drop2Read/blob/main/LICENSE"
download: "https://github.com/escapism-commits/Drop2Read/releases/latest"
freeDownload: true
macos: "15"
arch: "both"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-27"
screenshots: []
sources:
  - "https://github.com/escapism-commits/Drop2Read"
  - "https://drop2read.ru/en/"
  - "https://github.com/escapism-commits/Drop2Read/blob/main/GUIDE.md"
  - "https://github.com/escapism-commits/Drop2Read/releases/tag/v1.14.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/escapism-commits/Drop2Read/releases/download/v1.13.0/Drop2Read-1.13.0-229.dmg
    credit: Drop2Read contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Select books in Finder, right-click, and choose Send to Kindle. Drop2Read attaches the files to an email and sends it to your Kindle address in the background. The app's window can stay closed.

Connect Gmail directly and Drop2Read sends books through the Gmail API without opening Apple Mail. Google asks for permission to send email on your behalf. For other accounts, allow Drop2Read to control Apple Mail. You can switch between senders in settings, even if you use the same address with both methods.

EPUB, PDF, Word, RTF, text, HTML and common image files are accepted. One email holds up to 25 files and 18 MB in total. A larger selection is split over several emails, and the menu tells you how many before you click. A single file over 18 MB, or one in another format, grays out the command for the whole selection.

Setup takes a few minutes, and a wizard leads through it:

- Enter the address your Kindle shows under Your Account.
- Choose a sender from Apple Mail or sign in with Google.
- Approve that sender in your Amazon settings.
- Turn on the Finder extension in System Settings.

"Sent" means Gmail or Apple Mail accepted the message. Amazon still has to process the attachments before the books appear in your Kindle library. Drop2Read never asks for your Amazon password.

The app comes in English and Russian and runs on Apple silicon and Intel Macs with macOS 15 or later. It is ad-hoc signed and not notarized, so macOS blocks it until you allow it in Privacy & Security. After an update, folder permissions may have to be granted again. The project has no connection with Amazon.

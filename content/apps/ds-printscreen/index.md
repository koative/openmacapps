---
name: "DS PrintScreen"
summary: "Captures an area of a frozen screen, adds arrows or text and copies the picture to the clipboard."
category: "Utilities"
tags:
  - "screenshot-tool"
  - "screenshots"
  - "annotation"
  - "clipboard"
  - "menu-bar"
alternativeTo:
  - "lightshot"
  - "snipping-tool"
repository: "https://github.com/dstudiolabs/ds-printscreen"
website: "https://dstudio.com.ua/soft/ds-printscreen/"
license: "MIT"
licenseUrl: "https://github.com/dstudiolabs/ds-printscreen/blob/main/LICENSE"
download: "https://github.com/dstudiolabs/ds-printscreen/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: true
homebrew: "dstudiolabs/tap/ds-printscreen"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/dstudiolabs/ds-printscreen"
  - "https://github.com/dstudiolabs/ds-printscreen/releases/tag/v1.1.0"
  - "https://dstudio.com.ua/soft/ds-printscreen/"
  - "https://github.com/dstudiolabs/ds-printscreen/blob/main/README.md"
  - "https://github.com/dstudiolabs/ds-printscreen/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/dstudiolabs/ds-printscreen/releases/download/v1.1.0/DS-PrintScreen.dmg", "credit": "DS PrintScreen contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Press Shift-Command-9 and the screen freezes, so an open menu or a tooltip stays put while you select it. Draw an arrow, a box or a caption on the selection and you are done: the picture is on the clipboard.

A thumbnail then waits in the bottom corner, as it does with Apple's own screenshots. Drag it into a chat, an email or a Finder window, or click it to open the picture in Preview.

- The tools are arrow, line, box, pen, highlighter and text, and nothing more.
- Every connected display is captured at full resolution.
- The shortcut does not replace the ones macOS uses.
- Long pages in Safari and Chrome can be captured by scrolling, which needs permission to control the browser.

Files clean up after themselves. Captures are kept in a temporary folder and deleted after a day, which keeps the desktop clear but means you must save anything you want to keep.

Lightshot can upload a capture and give you a link. DS PrintScreen has no upload, account or server, so sharing happens through whichever app you drag the picture into. It has no screen recording and no text recognition either.

macOS asks for the Screen Recording permission before the first capture. The interface comes in 17 languages, and a built-in check looks for new versions.

It runs on macOS 14 or later on Apple silicon and Intel. The build is signed and notarized. The repository contains the Mac app; a separate Windows build is offered for download on the same release page.

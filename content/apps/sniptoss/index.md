---
name: "SnipToss"
summary: "Pins numbered notes to images, video frames, sound and screen captures, ready to paste into an AI chat."
category: "Developer tools"
tags:
  - annotation
  - screenshots
  - coding-agents
  - video
  - images
repository: "https://github.com/Moy339339/SnipToss"
website: "https://github.com/Moy339339/SnipToss"
license: "MIT"
licenseUrl: "https://github.com/Moy339339/SnipToss/blob/main/LICENSE"
download: "https://github.com/Moy339339/SnipToss/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Moy339339/SnipToss"
  - "https://github.com/Moy339339/SnipToss/blob/main/LICENSE"
  - "https://github.com/Moy339339/SnipToss/releases/tag/v1.7.1"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Moy339339/SnipToss/blob/main/design/icon/sniptoss-1024.png
    credit: SnipToss contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

SnipToss shows an AI assistant exactly what you mean by drawing on it. Open a picture or video, mark the spot, write a short note and add as many more as you need. One copy then carries every note with its number, position and a snapshot.

- Marks can be pins, rectangles, arrows or freehand lines, and one note can point at several places.
- In a video, a note belongs to a single frame or a stretch of time. Problems in the sound are marked on the waveform.
- Control+Option+Command+A captures part of the screen, which also works for replying to a long answer point by point.
- Copy as Images makes numbered pictures for chat apps, up to ten at a time by default.
- Copy as Text is for agents that read local files, such as Claude Code and Codex.

Notes are stored beside your work in a folder named `.sniptoss`, in an open format with a readable list. Add it to your ignore file if the notes should not end up in a Git repository.

SnipToss does not talk to any AI service itself. You paste the result, and from then on the chat app decides what happens to the picture. Check captures for private details first.

Recording the screen to a video is possible only in the Windows version for now. On the Mac you can open a recording made with another tool. Captures need Screen Recording permission, and a daily update check can be turned off.

Version 1.7.1 is a universal build for Apple silicon and Intel with macOS 14 or later. It is signed with the project's own certificate and not notarized, so each new version must be approved in Privacy & Security. Eleven languages are available.

---
name: "Hup"
summary: "Sends a small character onto your browser when a short-video feed is in front, and closes the tab if you keep scrolling."
category: "Productivity"
tags:
  - focus
  - distraction-free
  - website-blocking
  - menu-bar
repository: "https://github.com/Yvsleyen00941/Hup"
website: "https://yorben.me/hup/"
license: "MIT"
licenseUrl: "https://github.com/Yvsleyen00941/Hup/blob/main/LICENSE"
download: "https://github.com/Yvsleyen00941/Hup/releases/latest"
macos: "12"
arch: both
notarized: false
homebrew: "yvsleyen00941/tap/hup"
freeDownload: true
featured: false
added: "2026-12-08"
verified: "2026-12-08"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Yvsleyen00941/Hup"
  - "https://github.com/Yvsleyen00941/Hup/blob/main/LICENSE"
  - "https://github.com/Yvsleyen00941/Hup/releases"
  - "https://yorben.me/hup/"
  - "https://github.com/Yvsleyen00941/homebrew-tap/blob/main/Casks/hup.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Yvsleyen00941/Hup/blob/main/build/icon.png
    credit: Yorben Vander Sleyen
    license: MIT; upstream app icon, trademarks retained
---

Open TikTok during a study session and, after ten seconds, a small character climbs up over the top edge of your browser window. He tells you to get back to studying. Switch tabs and he cheers, then climbs back down.

Stay on the feed and he counts down from ten. Then he jumps onto the tab and hits it with a mallet until it cracks and shatters, and the real tab closes underneath.

- He watches TikTok, Instagram, YouTube Shorts, X, Reddit, Facebook, Snapchat and Threads, and each can be switched off in the menu.
- Ordinary YouTube videos, Google Docs and PDFs are left alone.
- He appears after 5, 10, 30 or 60 seconds, and the countdown lasts 5, 10 or 20.
- A 10-minute break keeps him away, and the menu counts the tabs he has closed.

On the Mac, Hup reads the address of the front tab in Safari, Chrome, Edge, Brave, Arc, Vivaldi or Opera. That takes an Automation permission, which macOS asks for once per browser. Firefox works only in the Windows version, which reads the window title and closes the tab with Ctrl+W. Titles are matched strictly, so a page called "Threads in Java" stays open. The developer says Hup never goes online and saves only its settings and the number of closed tabs.

SelfControl blocks a list of sites for a period you set in advance. Hup blocks nothing ahead of time and steps in only once the scrolling has started.

Hup sits in the menu bar with no window or Dock icon. It needs macOS 12 or later, with separate downloads for Apple silicon and Intel. Version 0.1.0 is not notarized, so the first launch needs Open Anyway in System Settings under Privacy & Security.

---
name: "Safe Lock"
summary: "Locks the Mac when the camera sees someone else open Slack, or when you leave your seat."
category: "Privacy & security"
tags:
  - security
  - lock-screen
  - camera
  - menu-bar
repository: "https://github.com/Vjex/SafeLock"
website: "https://github.com/Vjex/SafeLock"
license: "MIT"
licenseUrl: "https://github.com/Vjex/SafeLock/blob/main/LICENSE"
download: "https://github.com/Vjex/SafeLock/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Vjex/SafeLock"
  - "https://github.com/Vjex/SafeLock/blob/main/LICENSE"
  - "https://github.com/Vjex/SafeLock/releases/tag/v0.5.1"
  - "https://github.com/Vjex/SafeLock/blob/main/docs/slack-guard.md"
  - "https://github.com/Vjex/SafeLock/blob/main/docs/modes-and-schedule.md"
---

Safe Lock checks through the camera who is sitting at your Mac. In its default mode it does so for a few seconds each time Slack comes to the front. If the face is not yours, or nobody is there, the screen locks.

The other modes lock when you walk away. After a few seconds without input the camera looks for you, and a countdown appears if you are gone. Moving the mouse or coming back cancels it. Faster modes keep the camera on and lock in about four seconds, while slower ones save battery. One mode uses no camera and goes by keyboard and mouse alone.

Setup takes a minute: look at the camera while it learns your face, and save a few seated positions for the walk-away modes. Checks run from 10 in the morning to 7 in the evening unless you change the hours.

There are gaps. When it is too dark or the camera is covered, Safe Lock does not lock at all. If you leave with Slack already in front, someone can read it unless you turn on continuous checking. In the walk-away modes, anyone in your chair counts as you.

No pictures are stored or sent. A numeric fingerprint of your face stays on the Mac until you delete it. The app goes online only to look for updates, some of which can be marked as required.

It needs macOS 14 or later and a camera, and runs on Apple silicon and Intel. The build is self-signed and not notarized, so allow the first launch in Privacy & Security.

---
name: "SoundCloud for macOS"
summary: "Unofficial Mac app that wraps soundcloud.com in its own window, with media keys and Control Center controls."
category: "Media"
tags:
  - music
  - music-player
  - native
repository: "https://github.com/jettsba/SoundCloud-for-macOS"
website: "https://github.com/jettsba/SoundCloud-for-macOS"
license: "MIT"
licenseUrl: "https://github.com/jettsba/SoundCloud-for-macOS/blob/main/LICENSE"
download: "https://github.com/jettsba/SoundCloud-for-macOS/releases/latest"
arch: both
macos: "15.2"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/jettsba/SoundCloud-for-macOS"
  - "https://github.com/jettsba/SoundCloud-for-macOS/blob/main/LICENSE"
  - "https://github.com/jettsba/SoundCloud-for-macOS/releases"
---

Press your Mac's play, pause, or skip keys to control SoundCloud playback without switching to a browser tab. SoundCloud for macOS opens soundcloud.com inside a Swift WebView window and connects it to Control Center and Now Playing widgets with track titles and artwork. Closing the window leaves music running until you click the Dock icon to restore it or press ⌘Q to quit. Audio stays unthrottled in the background, and closing the laptop lid pauses playback until you resume manually.

Because the app depends on SoundCloud's web player markup, media keys and playback buttons can break whenever SoundCloud changes its site. It is also unofficial and not affiliated with or endorsed by SoundCloud.

You can sign in with email and password, Google, Apple, or Facebook, and cookies persist between launches. Tracks and artwork upload through the standard macOS file picker, while links to external websites open in your default browser. The title bar follows SoundCloud's theme to blend with the page.

It requires macOS 15.2 or later and runs on both Apple silicon and Intel Macs. Because the DMG is not notarized, macOS blocks the first launch. Allow it under System Settings, Privacy & Security, or clear the quarantine attribute in Terminal. Building from source needs Xcode 16 or later.

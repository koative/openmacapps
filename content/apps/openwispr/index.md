---
name: "OpenWispr"
summary: "Menu-bar dictation that runs the Moonshine speech model on your Mac and types the text at the cursor."
category: "AI"
tags:
  - dictation
  - speech-to-text
  - local-ai
  - voice-typing
alternativeTo:
  - wispr-flow
repository: "https://github.com/seeknull/openwispr"
website: "https://seeknull.github.io/openwispr/"
license: "MIT"
licenseUrl: "https://github.com/seeknull/openwispr/blob/main/LICENSE"
download: "https://github.com/seeknull/openwispr/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/seeknull/openwispr"
  - "https://github.com/seeknull/openwispr/blob/main/LICENSE"
  - "https://github.com/seeknull/openwispr/releases/latest"
  - "https://seeknull.github.io/openwispr/"
---

Press Fn and Option, dictate your note, and press them again to drop the text where your cursor sits. OpenWispr runs the Moonshine speech model locally on the CPU, so your voice works offline in editors, terminals, and chat apps. OpenWispr is MIT-licensed. Unlike Wispr Flow, OpenWispr requires no account and keeps its dictation path free of network calls.

The release build is unsigned. Because the build is not notarized, Gatekeeper asks you to right-click and choose Open on the first launch. Because the signature changes per build, you may need to re-grant permissions after updating.

- Two insertion modes: fast clipboard paste or synthesized keystrokes that leave your clipboard untouched.
- A floating pill visualizer that shows a pulsing dot and three moving mic-level bars while listening.
- Pure Swift build with no Electron or Python runtime, roughly 50 MB without the model or 280 MB bundled.
- Settings footer showing the running version, build timestamp, and git commit for bug reports.

OpenWispr requires macOS 13 or later and an Apple silicon Mac, with Microphone and Accessibility permissions granted, and the transcription engine has no telemetry, analytics SDK, or networking code. The project provides a grep command to verify that yourself. At v0.1, it lacks hotkey rebinding, launch at login, and notarized builds.

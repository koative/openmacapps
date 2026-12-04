---
name: "Buddy"
summary: "Answers questions about whatever is on your screen out loud from the notch, and draws on the screen as it explains."
category: "AI"
tags:
  - notch
  - ai-client
  - learning
  - annotation
  - voice
repository: "https://github.com/projects-hacks/buddy"
website: "https://projects-hacks.github.io/buddy/"
license: "MIT"
licenseUrl: "https://github.com/projects-hacks/buddy/blob/main/LICENSE"
download: "https://github.com/projects-hacks/buddy/releases/latest"
macos: "14.2"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/projects-hacks/buddy"
  - "https://github.com/projects-hacks/buddy/blob/main/LICENSE"
  - "https://github.com/projects-hacks/buddy/releases/latest"
  - "https://github.com/projects-hacks/buddy/blob/main/docs/install.md"
  - "https://projects-hacks.github.io/buddy/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/projects-hacks/buddy/blob/main/leanring-buddy/Assets.xcassets/AppIcon.appiconset/1024-mac.png
    credit: Buddy contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Buddy explains what is on your screen while pointing at it. Hold Control-Option and ask out loud, or press Control-Option-T to type, and it answers in speech from the notch area while drawing circles, arrows and sketches over the parts it talks about. Say "Buddy, wait" to cut in with another question.

Each question is sent with a screenshot to Claude Sonnet or Opus, or to a Gemini model, through API keys you supply. Anthropic is the recommended key, Gemini is optional, and a Deepgram key adds a more natural voice and better hearing. Keys stay in the Keychain and go only to their own service.

- Ask for a topic from scratch and the screen turns into a whiteboard, then you explain it back and it marks the gaps.
- Walkthroughs point at each button in another app and wait while you click.
- When a terminal or editor shows an error, the notch glows and one tap explains the failing line.
- In Excalidraw, draw.io, Miro or Freeform it marks up your diagram and sketches what is missing.
- Finished lessons become notebook pages, and a map shows which ideas are fading.

The screen is captured only while you ask, and notebooks and memory stay in your Library folder. Buddy started as a fork of Farza's Clicky. It needs macOS 14.2 or later on Apple silicon or Intel and asks for Microphone, Accessibility and Screen Recording access. The app is not notarized, so the first launch needs Open Anyway in Privacy and Security settings; after that it updates itself.

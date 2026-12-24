---
name: "Petal"
summary: "Local-first audio transcription and dictation, with optional cleanup by an on-device model or your own cloud key."
category: "Productivity"
tags:
  - transcription
  - dictation
  - speech-to-text
  - local-first
alternativeTo:
  - wispr-flow
repository: "https://github.com/Aayush9029/petal"
website: "https://github.com/Aayush9029/petal"
license: "MIT"
licenseUrl: "https://github.com/Aayush9029/petal/blob/main/LICENSE"
download: "https://github.com/Aayush9029/petal/releases"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Aayush9029/petal"
  - "https://github.com/Aayush9029/petal/blob/main/LICENSE"
  - "https://github.com/Aayush9029/petal/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Aayush9029/petal/main/PetalKit/Sources/Assets/Resources/Assets.xcassets/appIcon.imageset/appIcon%402x.png"
    credit: "Aayush"
    license: "MIT; upstream app icon, trademarks retained"
---

Dictate a message or a note and get text back, with the transcription done on your own Mac. Petal can then turn a rambling recording into the short message you meant. That cleanup is optional: it runs on Petal's own on-device model, Petal W1, or on a cloud model you choose.

For cloud cleanup you add a key from OpenAI, Anthropic or OpenRouter, or you point the app at a server such as Ollama or LM Studio. Different apps can use different models. Keys are stored in the macOS Keychain.

Cloud models receive the transcript. They also get a screenshot if you turn on the Screen option, which needs the Screen Recording permission.

There is a command line tool too. It transcribes audio files with any model you downloaded in the app and can write the result to a text file.

Unlike Wispr Flow, Petal is open source under the MIT license and can work without a cloud service. The README does not name a minimum macOS version.

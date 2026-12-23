---
name: "AI Intercom"
summary: "Holds a spoken Mandarin conversation with an AI model of your choice and dictates into other apps."
category: "AI"
tags:
  - voice
  - voice-typing
  - dictation
  - speech-to-text
  - ai-client
repository: "https://github.com/Bill-Fei/ai-intercom"
website: "https://bill-fei.github.io/ai-call/"
license: "ISC"
licenseUrl: "https://github.com/Bill-Fei/ai-intercom/blob/main/LICENSE"
download: "https://github.com/Bill-Fei/ai-intercom/releases"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Bill-Fei/ai-intercom"
  - "https://github.com/Bill-Fei/ai-intercom/blob/main/LICENSE"
  - "https://github.com/Bill-Fei/ai-intercom/releases/tag/v0.3.0"
  - "https://bill-fei.github.io/ai-call/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Bill-Fei/ai-intercom/releases/download/v0.3.0/AI-Intercom-0.3.0-macOS-arm64.zip
    credit: AI Intercom contributors
    license: ISC; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tap the right Command key and talk, and AI Intercom answers aloud in Mandarin while you keep working. The call shrinks to a floating capsule or opens into a window with the full conversation. Tap the right Option key instead, and your speech is typed into the text field you are in, without pressing Return.

Some requests are carried out rather than answered. You can ask for a weather forecast, open a folder, search YouTube, play a song from your Music library or look up who sent you an email. These commands run at once, with no confirmation, so a misheard sentence can trigger the wrong one. The model itself cannot see your screen or run scripts.

No model comes with it. You enter the address, model name and key of any service that speaks the OpenAI chat format, and that service receives your words and up to six earlier turns. A model running on your own Mac works too, without a key.

Speech recognition uses Apple's on-device engine and needs the language installed. Replies use the system voice unless you add an online one, which then receives the text it reads. Notes and meeting minutes are saved as Markdown in your Library folder.

The interface is in Chinese. AI Intercom asks for the microphone, speech recognition and Accessibility, plus Automation for Music, mail and the browser. It needs macOS 14 or later on Apple silicon. The release is a preview, ad-hoc signed and not notarized, so macOS blocks the first launch.

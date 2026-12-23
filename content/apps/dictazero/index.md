---
name: "DictaZero"
summary: "Types what you say into any app, with cloud speech services on your own key or an offline model."
category: "Productivity"
tags:
  - voice-typing
  - dictation
  - speech-to-text
  - local-ai
  - model-providers
  - cross-platform
alternativeTo:
  - wispr-flow
  - typeless
  - superwhisper
repository: "https://github.com/nasadunadu/DictaZero"
website: "https://dictazero.mykkai.com/en/"
license: "MIT"
licenseUrl: "https://github.com/nasadunadu/DictaZero/blob/main/LICENSE"
download: "https://github.com/nasadunadu/DictaZero/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/nasadunadu/DictaZero"
  - "https://github.com/nasadunadu/DictaZero/blob/main/LICENSE"
  - "https://github.com/nasadunadu/DictaZero/releases/tag/v0.7.9"
  - "https://github.com/nasadunadu/DictaZero/blob/main/SECURITY.md"
  - "https://dictazero.mykkai.com/en/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/nasadunadu/DictaZero/releases/download/v0.7.9/DictaZero-v0.7.9-macOS-arm64.dmg"
    credit: "TypeZero contributors"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Hold a shortcut key, speak, and the words appear in the field you are working in while you are still talking. When you let go, a language model can tidy the result: it drops filler words, applies corrections you made mid-sentence, breaks long speech into paragraphs and turns spoken lists into real ones. Short, clean sentences skip that step and are pasted at once.

You choose who does the listening:

- Volcengine, OpenAI or Groq in the cloud, with your own API key
- SenseVoice on the Mac, an 886 MB download that also takes over when a cloud service fails

The formatting step has a similar choice, from OpenAI, Google, Anthropic, DeepSeek and others to a local model in Ollama or LM Studio. With the offline speech model and plain output, nothing leaves your Mac. With a cloud engine, your audio goes to that provider, which bills you directly. Keys are stored in the Keychain.

Wispr Flow and Typeless tie dictation to an account with them. DictaZero has no service of its own. It leans toward people who mix Chinese and English, with spacing and number formatting for both, and it keeps a personal word list for names. The shortcut can be Fn, either Option, Command, Control or Shift key, or a combination you record.

The app was called TypeZero before, and the bundle in the disk image still has that name. It needs macOS 14 or later on Apple silicon, is notarized, and asks for the Microphone and Accessibility permissions. A Windows version is released separately.

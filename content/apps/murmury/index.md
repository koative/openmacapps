---
name: "Murmury"
summary: "Answers questions asked in your video calls from your own documents, in a window that screen sharing does not capture."
category: "AI"
tags:
  - meetings
  - transcription
  - speech-to-text
  - local-ai
  - language-models
  - documents
alternativeTo:
  - cluely
repository: "https://github.com/GianlucaBave/murmury"
website: "https://murmury.pages.dev"
license: "GPL-3.0"
licenseUrl: "https://github.com/GianlucaBave/murmury/blob/main/LICENSE"
download: "https://github.com/GianlucaBave/murmury/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/GianlucaBave/murmury"
  - "https://github.com/GianlucaBave/murmury/blob/main/LICENSE"
  - "https://github.com/GianlucaBave/murmury/releases/tag/v0.1.5"
  - "https://murmury.pages.dev"
  - "https://cluely.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/GianlucaBave/murmury/blob/main/packaging/murmury.icns
    credit: Gianluca Bave
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Murmury listens to the other side of a Zoom, Meet or Teams call and answers their questions from documents you load beforehand. Add PDFs, Excel sheets, Word files, PowerPoint decks or notes, pick an AI service, and press Start Listening. When someone asks something, bullet points appear in a small window, each naming its source down to the page, sheet or cell.

If the documents do not cover the question, the window says so rather than guessing. Clicking a source opens the PDF at that page, or the notes at that line, in a viewer that is also hidden from sharing. Like Cluely, Murmury shows answers in a window hidden from screen sharing, but it answers only from documents you load and cites a source for each point.

- Call audio is read inside macOS with ScreenCaptureKit, so no bot joins and no recording badge appears.
- Only the other side's speech triggers answers; your microphone never does.
- Whisper transcribes on your Mac, using a speech model of about 1.6 GB fetched on first start.
- Answers come from Claude, OpenAI, Gemini, Grok, Groq, Mistral or OpenRouter with your own key, or from Ollama or LM Studio.

Privacy depends on the model. Only the text of a question and your documents go to the chosen service, and with a local model on the same Mac nothing leaves it at all. Transcripts and answers live in memory and vanish when you quit.

The window uses macOS's sharing exclusion, and a bundled script lets you confirm it stays out of captures after each system update. The project asks you to tell participants where the law requires it, and not to use Murmury in exams, tests or job interviews.

It needs an Apple silicon Mac with macOS 13 or later and the Screen and System Audio Recording permission. The disk image is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy and Security settings.

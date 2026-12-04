---
name: "Carbon"
summary: "Transcribes your meetings on the Mac from the menu bar and saves each one as a Markdown file, with no bot joining the call."
category: "Productivity"
tags:
  - meetings
  - transcription
  - speech-to-text
  - menu-bar
  - markdown
alternativeTo:
  - otter-ai
repository: "https://github.com/AlexDemzz/carbon"
website: "https://carbon.alexandrejoly.me"
license: "MIT"
licenseUrl: "https://github.com/AlexDemzz/carbon/blob/main/LICENSE"
download: "https://github.com/AlexDemzz/carbon/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/AlexDemzz/carbon"
  - "https://github.com/AlexDemzz/carbon/blob/main/LICENSE"
  - "https://github.com/AlexDemzz/carbon/releases/tag/v0.7.0"
  - "https://carbon.alexandrejoly.me"
  - "https://carbon.alexandrejoly.me/download"
assets:
  - path: ./assets/icon.png
    source: https://github.com/AlexDemzz/carbon/releases/download/v0.7.0/Carbon-0.7.0.dmg
    credit: Carbon contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Carbon writes down your meetings without joining them. When Zoom, Google Meet, Teams, Webex, FaceTime or another app starts using the microphone, Carbon starts transcribing and says so in a notification. When the call ends, the meeting becomes one Markdown file in `~/Carbon`, filed by year, with the transcript under a frontmatter block.

Your microphone is labelled Me and the call audio becomes Speaker A, Speaker B and so on. Name a speaker once and Carbon keeps a voice print, so the same person is named in later meetings. Transcription uses Apple's SpeechTranscriber, speaker separation runs in a bundled helper, and with calendar access the title and participants come from the matching event. When you speak several languages, Carbon follows the one being spoken.

- Audio is deleted once the transcript is written, unless you turn on Keep audio.
- Renaming a speaker or a meeting changes only those labels, never the text.
- An optional webhook posts each new meeting's details to your own URL, for an agent or an n8n flow.

Otter.ai records and transcribes in its cloud and adds its own summaries. Carbon has no account and no summaries of its own; it leaves the files for whatever AI agent you use.

Carbon needs macOS 26 on an Apple silicon Mac. Version 0.7.0 is signed and notarized.

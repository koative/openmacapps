---
name: "OpenTypeless"
summary: "Voice typing that turns speech into cleaned-up text in any app, with your own AI keys or an optional paid cloud."
category: "AI"
tags:
  - dictation
  - speech-to-text
  - writing
  - cross-platform
  - voice-typing
repository: https://github.com/tover0314-w/opentypeless
website: https://www.opentypeless.com
license: MIT
licenseUrl: https://github.com/tover0314-w/opentypeless/blob/main/LICENSE
download: https://github.com/tover0314-w/opentypeless/releases/latest
macos: "10.15"
arch: both
notarized: true
alternativeTo:
  - wispr-flow
  - typeless
freeDownload: true
featured: false
added: '2026-10-17'
verified: '2026-12-17'
icon: ./assets/icon.png
screenshots:
  - src: ./assets/home.png
    alt: "OpenTypeless home window with the Dictate, Translate and Ask anything shortcuts and the microphone and output settings, a documentation preview with sample content."
    source: https://github.com/tover0314-w/opentypeless/blob/v1.1.100/docs/images/v1.1.90-home-window-en.png
    credit: OpenTypeless contributors
  - src: ./assets/models.png
    alt: "OpenTypeless Models window with separate providers for speech recognition and the AI model, a documentation preview with sample content."
    source: https://github.com/tover0314-w/opentypeless/blob/v1.1.100/docs/images/v1.1.90-models-window-en.png
    credit: OpenTypeless contributors
sources:
  - https://github.com/tover0314-w/opentypeless
  - https://github.com/tover0314-w/opentypeless/blob/main/LICENSE
  - https://github.com/tover0314-w/opentypeless/releases
  - https://www.opentypeless.com
  - https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.100
  - https://github.com/koative/openmacapps/issues/124
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/tover0314-w/opentypeless/main/src-tauri/icons/icon.icns
    credit: "OpenTypeless contributors"
    license: "MIT repository asset; name and logo retained by the project"
  - path: ./assets/home.png
    source: https://github.com/tover0314-w/opentypeless/blob/v1.1.100/docs/images/v1.1.90-home-window-en.png
    credit: OpenTypeless contributors
    license: MIT; upstream project documentation asset
  - path: ./assets/models.png
    source: https://github.com/tover0314-w/opentypeless/blob/v1.1.100/docs/images/v1.1.90-models-window-en.png
    credit: OpenTypeless contributors
    license: MIT; upstream project documentation asset
---

OpenTypeless turns speech into text in the app you are already using. Press a shortcut, speak, and the result is inserted, pasted or copied; other shortcuts translate dictated or selected text, or ask a one-shot spoken question and show the answer in a small floating note. Speech recognition and text rewriting are configured separately, and rewriting can be switched off to keep the plain transcription. It can adapt the writing style to the active app, follow your own instructions, and apply a local dictionary of names, terms and correction rules. History keeps earlier dictations and answers searchable on the Mac.

For both steps you can use your own keys for providers such as OpenAI-compatible APIs, Deepgram or Groq, the developers' paid OpenTypeless Cloud plans, which the app recommends by default, or a compatible local server. Running speech recognition on the Mac needs a separately installed speech server; choosing a local endpoint does not install a model. Your transcript, instructions and any selected text go to whichever model you configure. Compared with Wispr Flow, which runs on its own cloud service, OpenTypeless is MIT-licensed and lets you choose the provider. Version 1.1.100 is a universal disk image for Intel and Apple silicon, Developer ID-signed and notarized; recording and text insertion need the matching macOS permissions.

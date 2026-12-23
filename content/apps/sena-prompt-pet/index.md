---
name: "Sena Prompt Pet"
summary: "Rewrites a rough draft in any text field into a structured AI prompt, with an animated desktop companion."
category: "AI"
tags:
  - ai-writing
  - desktop-pet
  - keyboard-shortcuts
  - model-providers
  - cross-platform
repository: "https://github.com/tomato-hug/sena-prompt-pet"
website: "https://sena.douqu.online/en/"
license: "Apache-2.0"
licenseUrl: "https://github.com/tomato-hug/sena-prompt-pet/blob/main/LICENSE"
download: "https://github.com/tomato-hug/sena-prompt-pet/releases/latest"
freeDownload: true
macos: "13"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/tomato-hug/sena-prompt-pet"
  - "https://github.com/tomato-hug/sena-prompt-pet/blob/main/LICENSE"
  - "https://github.com/tomato-hug/sena-prompt-pet/releases/tag/v2.3.0-beta.3"
  - "https://github.com/tomato-hug/sena-prompt-pet/blob/main/NOTICE"
  - "https://github.com/tomato-hug/sena-prompt-pet/blob/main/SECURITY.md"
  - "https://sena.douqu.online/en/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/tomato-hug/sena-prompt-pet/releases/download/v2.3.0-beta.3/SenaPromptPet_2.3.0-beta.3_aarch64.dmg"
    credit: "tomato-hug"
    license: "Apache-2.0; character artwork under the terms in NOTICE, trademarks retained"
icon: ./assets/icon.png
---

Write a rough request in a chat box or editor, press Option-E, and Sena replaces it with a longer prompt that spells out the role, the limits and what a good answer must contain. You have eight seconds to undo. If a field does not allow editing from outside, Option-Space opens a floating panel where you do the same and copy the result.

Nine built-in styles cover areas such as code, product documents, research, and image or video prompts, and Sena can choose one for you. You can add your own with a role name, rules and trigger words. Links, file paths and exact names in the draft are compared with the result so they do not get lost. Terminal apps are left out on purpose, so a rewrite never runs as a command.

The other half is a cartoon character that sits on the edge of the field you type in. She has five outfits, and she can play classical piano pieces note by note at the pace of your typing. The app counts keystrokes for this and does not record which keys you press.

Your draft has to go to a language model. Without setup, that is the author's own relay server, limited to 100 rewrites a month for each device. You can use DeepSeek, any service with an OpenAI-style interface or a local Ollama model instead, with your own key, which is stored in a local file.

Sena needs the Accessibility permission to read and replace text. The current release, 2.3.0-beta.3, is notarized for Apple silicon with macOS 13 or later. The code is under Apache 2.0, but the character art and sounds have narrower terms, set out in the NOTICE file.

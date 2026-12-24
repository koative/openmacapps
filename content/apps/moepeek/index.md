---
name: "MoePeek"
summary: "A menu bar translator that turns selected text, screenshots or the clipboard into a floating translation panel."
category: "Productivity"
tags: ["translation", "ocr", "menu-bar", "keyboard-shortcuts"]
alternativeTo: ["deepl"]
repository: "https://github.com/cosZone/MoePeek"
website: "https://github.com/cosZone/MoePeek"
license: "AGPL-3.0"
licenseUrl: "https://github.com/cosZone/MoePeek/blob/main/LICENSE"
download: "https://github.com/cosZone/MoePeek/releases"
macos: "15"
freeDownload: true
featured: false
added: "2026-10-17"
verified: "2026-12-24"
sources: ["https://github.com/cosZone/MoePeek", "https://github.com/cosZone/MoePeek/blob/main/LICENSE", "https://github.com/cosZone/MoePeek/releases/tag/v0.20.0"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/cosZone/MoePeek/main/Resources/AppIcon.icon/Assets/MoePeek.png", "credit": "cosZone and MoePeek contributors", "license": "AGPL-3.0 repository asset; trademarks retained"}]
screenshots: []
---

Press Option-D after selecting text in any app to see a translation in a floating panel without losing focus. You can also capture a screen region with OCR using Option-S, translate the clipboard with Option-V, or type text manually with Option-A. An opt-in smart mode falls back through selection, clipboard, and manual input. Text grabbing tries the Accessibility API first, then AppleScript, then the clipboard. Apple speech synthesis can read results aloud, and LLM output renders Markdown. Optional extensions connect with OpenClip and PopClip.

The developer describes MoePeek as a personal, AI vibe-coded side project rather than a polished tool. Expect edge cases in text selection and window handling. It is also not notarized with Apple, so Gatekeeper may block the first launch and call the app damaged. You then need to clear the quarantine attribute in Terminal before opening it.

First launch prompts you for Accessibility permission to grab text and Screen Recording permission for OCR screenshots. Sparkle handles automatic updates. The source code is open under AGPL-3.0, so derivative works must stay open source too.

Apple Translation on macOS 15 or later runs on your Mac, as do local LLM tools including Ollama, LM Studio, and Rapid-MLX. Web services such as Google, Bing, and Youdao, cloud LLM providers, and API services like DeepL send text off the Mac.

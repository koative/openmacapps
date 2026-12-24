---
name: "ClipAI"
summary: "Clipboard history for macOS with one-click AI prompts on copied text and code, using your own OpenAI or Gemini API key."
category: "Productivity"
tags:
  - clipboard
  - clipboard-manager
  - menu-bar
alternativeTo:
  - paste
repository: "https://github.com/michaelh03/ClipAi"
website: "https://github.com/michaelh03/ClipAi"
license: "MIT"
licenseUrl: "https://github.com/michaelh03/ClipAi/blob/master/LICENSE"
download: "https://github.com/michaelh03/ClipAi/releases"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/michaelh03/ClipAi"
  - "https://github.com/michaelh03/ClipAi/blob/master/LICENSE"
  - "https://github.com/michaelh03/ClipAi/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/michaelh03/ClipAi/releases/download/ClipAi-1.0.3/ClipAI-1.0.3.dmg"
    credit: "Michael Hait"
    license: "MIT; upstream app icon, trademarks retained"
---

When you copy text or code and keep switching to a browser chatbot, ClipAI moves that step into your menu bar. It stores a searchable clipboard history and previews text, images, and code with automatic syntax highlighting. Global hotkeys open the history window or trigger an AI prompt.

AI prompts need your own API key from OpenAI or Google Gemini, entered in Settings. Any item you run through a prompt goes to that chosen provider.

ClipAI includes prompt templates for code reviews, JIRA ticket drafts, and text rewrites. You can also write custom prompts using the `{input}` placeholder for the copied content and assign each one a global hotkey.

As an open-source alternative to Paste under the MIT License, ClipAI runs on both Apple silicon and Intel Macs. Homebrew users can run `brew install --cask michaelh03/clipai/clipai`. The build is notarized, so macOS opens it normally.

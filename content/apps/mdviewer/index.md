---
name: "MDViewer"
summary: "Renders Markdown files with live reload, Quick Look previews, Mermaid diagrams, math, and optional AI summaries."
category: "Productivity"
tags:
  - markdown
  - quick-look
  - native
  - documents
repository: "https://github.com/mmmikael/mdviewer"
website: "https://mmmikael.github.io/mdviewer/"
license: "MIT"
licenseUrl: "https://github.com/mmmikael/mdviewer/blob/main/LICENSE"
download: "https://github.com/mmmikael/mdviewer/releases/latest"
arch: both
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/mmmikael/mdviewer"
  - "https://github.com/mmmikael/mdviewer/blob/main/LICENSE"
  - "https://github.com/mmmikael/mdviewer/releases"
  - "https://mmmikael.github.io/mdviewer/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/mmmikael/mdviewer/main/src-tauri/icons/icon.icns"
    credit: "Mikael Rousson"
    license: "MIT; upstream app icon, trademarks retained"
---

Keep MDViewer open beside your editor or coding agent, and every saved Markdown file reloads on screen while holding your scroll position. It is built for reading rather than editing, so you write documents elsewhere.

Inside a document, it renders tables, task lists, footnotes, GitHub alert boxes, front matter, local images, Mermaid diagrams, KaTeX math, and syntax-highlighted code. Select a `.md` file in Finder and press Space for a Quick Look preview that keeps diagrams, math, and highlighted code intact. Tabs, a table-of-contents sidebar, find in page, zoom, and back-and-forward navigation help you move through linked files. You can export to PDF or a standalone HTML file, copy formatted text for Mail, Google Docs, or Slack, and set it as your default Markdown app in Settings.

Press Shift-Command-S to generate a summary as a list or a Mermaid diagram whose nodes link to sections. It runs against OpenRouter, OpenAI, Anthropic, Gemini, Grok, and similar services with your key, or local models through Ollama and LM Studio.

MDViewer requires macOS 13 or later on Apple silicon or Intel Macs, and you can also install it through Homebrew. Releases are signed and notarized. The developer reports no accounts and no tracking. Documents cannot run scripts, API keys stay in the macOS keychain, and files are sent to an AI provider only after you confirm.

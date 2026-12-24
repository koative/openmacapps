---
name: "Unfoldly"
summary: "Searches the files on your Mac by what they contain, using local AI models, with nothing uploaded."
category: "Productivity"
tags:
  - search
  - local-ai
  - files
repository: "https://github.com/Unary-Works/Unfoldly"
website: "https://www.unfoldly.io/"
license: "Apache-2.0"
licenseUrl: "https://github.com/Unary-Works/Unfoldly/blob/main/LICENSE"
download: "https://github.com/Unary-Works/Unfoldly/releases/latest"
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Unary-Works/Unfoldly"
  - "https://github.com/Unary-Works/Unfoldly/blob/main/LICENSE"
  - "https://github.com/Unary-Works/Unfoldly/releases"
  - "https://www.unfoldly.io/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Unary-Works/Unfoldly/main/apps/desktop/src-tauri/icons/icon.icns"
    credit: "Unary Works LLC"
    license: "Apache-2.0; upstream app icon (converted from .icns, resized), trademarks retained"
---

When you remember what a file was about but forgot its name, describe the content. Unfoldly then searches the folders you select. Unfoldly indexes documents, spreadsheets, slides, images, audio, video, and structured files such as JSONL or YAML. It extracts text, visual signals, transcripts, and embeddings so searches match meaning and visual content.

Once you find a file or a video moment, ask follow-up questions. The source stays in context. You can summarize documents, ask about recordings, or compare notes without an account.

- Indexing covers only the folders and files you explicitly pick.
- Local retrieval runs on ChromaDB with BGE-family embedding and reranking models.
- Model options include local GGUF text and vision-language models from families such as Gemma, Qwen, and Llama.
- An included script (`scripts/uninstall-mac.sh`) deletes indexes, models, logs, and app bundles after confirmation, leaving original files intact.

This macOS-only build is labeled early beta and is signed and notarized, so Gatekeeper lets it open normally. Result quality varies with file structure, size, parser availability, and model choice, and indexes, downloaded models, chat history, preferences, and logs live in the local app data directory. The app may go online for models or updates, though the developer says file contents are not uploaded.

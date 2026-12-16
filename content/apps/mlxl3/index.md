---
name: "MLXL3 Desktop"
summary: "Runs EXL3-quantized language and image models on Apple silicon for chat, a folder-editing agent and a local API server."
category: "AI"
tags:
  - local-ai
  - llm
  - ai-agent
  - image-generation
  - apple-silicon
alternativeTo:
  - lm-studio
repository: "https://github.com/0xZKnw/trellis"
website: "https://trellis.0xzknw.tech/"
license: "GPL-3.0"
licenseUrl: "https://github.com/0xZKnw/trellis/blob/main/LICENSE"
download: "https://github.com/0xZKnw/trellis/releases/latest"
macos: "26.2"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "0xzknw/mlxl3/mlxl3-desktop"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/0xZKnw/trellis"
  - "https://github.com/0xZKnw/trellis/blob/main/LICENSE"
  - "https://github.com/0xZKnw/trellis/releases/tag/v2.5.6"
  - "https://trellis.0xzknw.tech/"
  - "https://github.com/0xZKnw/homebrew-mlxl3/blob/main/Casks/mlxl3-desktop.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/0xZKnw/trellis/blob/main/apps/MLXL3Studio/Resources/AppDockIcon.png
    credit: MLXL3 Desktop contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MLXL3 Desktop runs large language models on your Mac in the EXL3 format, a quantization that keeps big models small enough for a laptop's memory. Open Models, download a recommended checkpoint from Hugging Face or import a local EXL3 folder, pick it at the top of the window and start asking. The engine is written in Rust on Apple MLX with custom Metal kernels.

Every question is a task for an agent that can read, search and edit files and run commands in a folder you give it, or in a private copy. Reading, writing, commands and internet access are separate switches. Destructive commands wait for your approval, and on macOS commands run in a sandbox that keeps them inside the workspace. Each turn records which files it touched, and MCP servers from your own configuration can be added.

- Image generation with Qwen Image in a fast Turbo variant and an adjustable Base variant.
- Decision models that answer typed questions with probabilities.
- A server that keeps a model loaded behind OpenAI, Anthropic and Ollama-compatible APIs, with a generated key.
- A lab for token use, speed figures and side-by-side model comparisons.

LM Studio loads GGUF and MLX models from many families. MLXL3 runs only EXL3 checkpoints, and its catalogue lists the tested families, among them Qwen, Gemma 4, LFM and Inkling.

The Mac app needs an Apple silicon Mac with macOS 26.2 or later. It is ad-hoc signed and not notarized, so the first launch must be allowed in Privacy & Security. A Windows build uses ExLlamaV3 on NVIDIA graphics cards.

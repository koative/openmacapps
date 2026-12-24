---
name: "AIRI"
summary: "A desktop AI companion with a Live2D or VRM character that talks, listens and can join games and chats."
category: "AI"
tags: ["chat", "language-models", "model-providers", "speech", "animation", "cross-platform"]
repository: "https://github.com/moeru-ai/airi"
website: "https://airi.moeru.ai"
license: "MIT"
licenseUrl: "https://github.com/moeru-ai/airi/blob/main/LICENSE"
download: "https://github.com/moeru-ai/airi/releases"
arch: both
homebrew: "airi"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/moeru-ai/airi", "https://github.com/moeru-ai/airi/blob/main/LICENSE", "https://github.com/moeru-ai/airi/releases", "https://airi.moeru.ai/docs/en/docs/manual/tamagotchi", "https://airi.moeru.ai/docs/en/docs/manual/tamagotchi/setup-and-use/", "https://formulae.brew.sh/cask/airi", "https://github.com/moeru-ai/airi/blob/main/packages/stage-ui/src/stores/settings/analytics.ts", "https://github.com/moeru-ai/airi/blob/main/packages/i18n/src/locales/en/settings.yaml"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/moeru-ai/airi/blob/main/apps/stage-tamagotchi/build/icon.png", "credit": "Moeru AI and AIRI contributors", "license": "MIT; upstream project asset, trademarks retained"}]
---

AIRI puts an animated character on your desktop that you talk to by typing or speaking, and it answers through a language model you connect. The idea comes from the AI streamer Neuro-sama. A small control panel beside the character opens the chat window and settings, or pins the character above other windows.

On first launch you choose a chat provider. OpenRouter, OpenAI, Anthropic, Google Gemini, DeepSeek and local Ollama are among the options, or you can sign in to AIRI's own service. Cloud providers need your API key and receive what you send them.

- Characters can be Live2D, VRM, MMD, Spine or still-image models.
- Speech can come from a cloud voice service or a local model.
- The character can chat in Discord and Telegram.
- It can also play Minecraft.

The project calls itself early in development, and parts such as long-term memory are still unfinished. Expect rough edges.

Usage analytics and error reports are on by default. The app describes them as anonymous, and you can switch them off under Settings, System, General.

Downloads exist for Apple silicon and Intel Macs, while the Homebrew cask targets Apple silicon. A browser version and mobile builds are also available.

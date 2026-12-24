---
name: "SiliconScope"
summary: "A system monitor for Apple silicon Macs that charts CPU, GPU, Neural Engine, media engine and memory bandwidth."
category: "Utilities"
tags: ["system-monitoring", "menu-bar", "monitoring", "processes", "system-monitor"]
repository: "https://github.com/kennss/SiliconScope"
website: "https://siliconscope.calidalab.ai"
license: "MIT"
licenseUrl: "https://github.com/kennss/SiliconScope/blob/main/LICENSE"
download: "https://github.com/kennss/SiliconScope/releases"
arch: apple-silicon
macos: "14"
freeDownload: true
homebrew: "siliconscope"
featured: false
added: "2026-10-17"
verified: "2026-12-24"
sources: ["https://github.com/kennss/SiliconScope", "https://github.com/kennss/SiliconScope/blob/main/LICENSE", "https://github.com/kennss/SiliconScope/releases/tag/v4.6.0"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/kennss/SiliconScope/main/site/public/icon.png", "credit": "Kennt Kim (Calida Lab)", "license": "MIT repository asset; trademarks retained"}]
screenshots: []
---

Watch how local AI and video jobs load your Mac without entering a sudo password. SiliconScope charts Neural Engine residency, media engine bandwidth, and memory bandwidth by engine, plus CPU efficiency and performance cores, GPU load, power, temperatures, fans, network, storage, and battery health.

Pin CPU, GPU, memory, network, storage, sensor, or battery cards as separate menu bar items with bars, graphs, lines, or values. Selecting a process opens an inspector showing its core split, instructions per cycle, power draw, and Neural Engine memory. You can record sessions to local .ssrec files for playback and scrubbing, or run a short tokens-per-second benchmark per model.

Run a small agent on headless Macs, Linux GPU boxes, or cloud servers to monitor them in the same window. Remote Macs include Neural Engine metrics, while Linux hosts show GPU clocks, power caps, VRAM usage, Ollama models, ComfyUI queues, and containers. LAN hosts appear through mDNS. Links use TLS, token authentication, and first-connect certificate pinning.

SiliconScope needs macOS 14 or later on Apple silicon. Pre-release macOS versions are not supported. It ships signed and notarized, and you can install it via Homebrew cask too. Sparkle downloads updates in the background and installs them on the next quit without relaunching, unless you disable automatic updates in Settings.

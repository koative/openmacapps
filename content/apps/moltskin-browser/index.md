---
name: "Moltskin Browser"
summary: "Chromium browser that runs each profile with its own cookies, proxy, time zone and fingerprint, driven by hand, MCP or Playwright."
category: "Internet"
tags:
  - browser
  - chromium
  - profiles
  - proxy
  - automation
  - mcp
  - testing
alternativeTo:
  - google-chrome
repository: "https://github.com/yushui2022/Moltskin-Browser"
website: "https://github.com/yushui2022/Moltskin-Browser"
license: "MIT"
licenseUrl: "https://github.com/yushui2022/Moltskin-Browser/blob/main/LICENSE"
download: "https://github.com/yushui2022/Moltskin-Browser/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-17"
verified: "2026-12-17"
sources:
  - "https://github.com/yushui2022/Moltskin-Browser"
  - "https://github.com/yushui2022/Moltskin-Browser/blob/main/LICENSE"
  - "https://github.com/yushui2022/Moltskin-Browser/releases/tag/v1.0.13"
  - "https://github.com/koative/openmacapps/issues/126"
assets:
  - path: ./assets/icon.png
    source: https://github.com/yushui2022/Moltskin-Browser/releases/download/v1.0.13/Moltskin-1.0.13-macOS-arm64.dmg
    credit: Moltskin Browser contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Moltskin opens Chromium windows that each run from their own profile, with separate cookies, storage, proxy, language, time zone and browser fingerprint. You create and launch profiles from a control panel, so two accounts on the same site can stay signed in side by side. Google Chrome profiles also keep logins apart, but every one of them shows sites the same Mac, network address and time zone. For repeated checks, a local HTTP API, a command-line tool and an MCP server let agents such as Claude Code or Codex open and drive profiles. Playwright can attach to a running profile over the Chrome DevTools Protocol. The optional AI agent sends nothing until you add a key for a provider such as OpenAI, Anthropic or DeepSeek, or point it at a compatible local endpoint like Ollama.

Release 1.0.13 needs macOS 14 or later and runs only on Apple silicon. It is signed with a Developer ID belonging to Shanghai Wenma Artificial Intelligence Technology Co., Ltd and notarized, so it opens without a Gatekeeper warning. The disk image is about 230 MB because it bundles Chromium and a Python runtime. Its engine is Chromium 159.0.8154.59, while Chrome 160 was already the stable release, so browser security fixes can reach Moltskin later than Chrome. The API listens only on 127.0.0.1 and requires a token. Each running profile's DevTools port is also on 127.0.0.1 but has no password, so any program on the Mac can control a signed-in profile. The fingerprint spoofing is built to get past the multi-account and bot detection many sites use, which can break their terms of service. Proxy checks look up your exit address with services such as ipinfo.io, and updates from GitHub are checked against a SHA-256 hash and the developer's signing team before they install.

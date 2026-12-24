---
name: "Feather"
summary: "AI writing assistant that drafts replies from the text on your screen, using your own API key or a paid hosted plan."
category: "AI"
tags:
  - ai
  - writing
  - productivity
  - keyboard-shortcuts
repository: "https://github.com/yurirxmos/feather"
website: "https://feather.rxmos.dev"
license: "MIT"
licenseUrl: "https://github.com/yurirxmos/feather/blob/main/LICENSE"
download: "https://feather.rxmos.dev/download"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/yurirxmos/feather"
  - "https://github.com/yurirxmos/feather/blob/main/LICENSE"
  - "https://github.com/yurirxmos/feather/releases"
  - "https://feather.rxmos.dev"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/yurirxmos/feather/main/Assets/AppIcon.icns"
    credit: "Yuri Ramos"
    license: "MIT; upstream app icon, trademarks retained"
---

Press `⌥ Space` in any app, describe what you want to say, and draft text from the focused field, selected text, window text, and optionally a screenshot. Press `Return` to insert the reply, `⌘ Return` to copy it, or keep typing to refine it. Feather never pastes into password fields and copies the text instead. It keeps your last 5 instructions and replies on disk for recall with `↑`, without saving screen context.

Use your own OpenAI, Claude, or OpenCode Go API key, stored in the macOS Keychain, or subscribe to Feather Plus, an optional paid hosted plan that needs no key. An optional free account signed in via email link syncs reply settings across computers.

Feather requires macOS 14 or later, with separate signed and notarized builds for Apple silicon and Intel. You must grant both Accessibility and Screen Recording permissions, and Screen Recording is required even when screenshots are off; relaunch after granting it.

Screen context is captured only on shortcut press and sent solely to your chosen provider. On Feather Plus, requests include your operating system and pass through the author's server without storing prompts, context, or replies. Only your email, reply settings, plan, operating system, and request, token, and cost counts are kept. Updates check GitHub Releases; release notes say the Mac app installs them on the next quit without asking, while documentation says it asks first. Optional feedback sends your message, optional email, and app and system versions.

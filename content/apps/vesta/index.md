---
name: 'Vesta'
summary: 'A terminal built on libghostty for running coding agents in parallel, with a workspace sidebar, splits and persistent sessions.'
category: 'Developer tools'
tags:
  - terminal
  - coding-agents
  - workspaces
  - terminal-emulator
repository: https://github.com/vestaterm/Vesta
website: https://vestaterm.github.io/vesta-site/
license: MIT
licenseUrl: https://github.com/vestaterm/Vesta/blob/main/LICENSE
download: https://github.com/vestaterm/Vesta/releases
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/vestaterm/Vesta
  - https://github.com/vestaterm/Vesta/blob/main/LICENSE
  - https://github.com/vestaterm/Vesta/releases
  - https://vestaterm.github.io/vesta-site/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/vestaterm/Vesta/main/assets/AppIcon-1024.png
    credit: 'Nuh Naci Kusculu (Vesta)'
    license: 'MIT repository asset; Vesta name and icon retained by the project'
---

Press `⌘T` to open a new workspace at the active workspace's folder with no picker, or run several coding agents side by side in separate splits. Vesta embeds libghostty through GhosttyKit rather than forking Ghostty, so it uses Ghostty's Metal renderer and reads `~/.config/ghostty/config` unchanged while layering `vesta-*` keys for chrome settings.

A background daemon called `vestad` holds each pane's shell and keeps its last 256 KB of raw output. When you quit with `⌘Q` or close the last window, shells stay alive and reattach when you reopen the app. Only the visible workspace reattaches at launch. You can turn persistence off with `vesta-persist = false`.

- Each workspace card shows the last four rendered lines of its focused pane, pane counts, and OSC 133 status marks for unseen failures or successes.
- Native splits (`⌘D` and `⌘⇧D`) pair with tmux-style `ctrl+b` prefix bindings to split, focus, zoom, detach, or kill shells.
- The `vesta` CLI drives the live app over a local Unix socket to open workspaces, send keys, capture output, and read JSON state.
- Install the signed, notarized app and CLI with `brew install --cask vestaterm/tap/vesta-terminal`; an in-app updater handles later releases.

Pressing `⌘W` kills the focused pane's shell, or closes the workspace when one pane is left. `⌘⇧W` always closes the workspace and kills its shells. A reboot ends every live shell, though `vesta-persist-scrollback` stays on by default to replay saved history from disk above a fresh prompt.

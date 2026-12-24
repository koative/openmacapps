---
name: 'Reactotron'
summary: 'A desktop debugger for React and React Native apps that shows state, network requests, logs and performance.'
category: 'Developer tools'
tags:
  - inspection
  - http
  - cross-platform
repository: https://github.com/infinitered/reactotron
website: https://docs.infinite.red/reactotron/
license: MIT
licenseUrl: https://github.com/infinitered/reactotron/blob/master/LICENSE
download: https://github.com/infinitered/reactotron/releases?q=reactotron-app&expanded=true
arch: both
freeDownload: true
homebrew: "reactotron"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/infinitered/reactotron
  - https://github.com/infinitered/reactotron/blob/master/LICENSE
  - https://github.com/infinitered/reactotron/releases?q=reactotron-app&expanded=true
  - https://formulae.brew.sh/cask/reactotron
  - https://docs.infinite.red/reactotron/
  - https://docs.infinite.red/reactotron/mcp/
  - https://github.com/infinitered/reactotron/blob/master/docs/quick-start/react-native.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/infinitered/reactotron/master/apps/reactotron-app/icon.png
    credit: 'Infinite Red'
    license: 'MIT repository asset; Reactotron name and logo retained by Infinite Red'
---

Reactotron shows what a React or React Native app is doing while it runs. Install the matching client library in your project as a development dependency, call `connect()`, and events appear in the desktop window.

- API requests and responses
- log messages and errors, with source-mapped stack traces
- application state from Redux or MobX-State-Tree, with subscriptions to chosen paths
- quick performance benchmarks
- React Native AsyncStorage changes, and image overlays for checking a layout on screen

You can also send things back. Dispatch an action, replace the whole state tree or trigger a custom command you defined in your own code. Because the client is a development dependency, it adds nothing to production builds.

A built-in MCP server lets Claude Code read the timeline, inspect state and dispatch actions. It is off until you press the MCP button in the footer. Anything the assistant reads goes to that tool, so the project offers redaction settings for sensitive values.

The Mac app comes in Intel and Apple silicon builds, attached to releases tagged `reactotron-app`, and as a Homebrew cask. Windows and Linux builds are also published. Infinite Red maintains it as free software under the MIT license.

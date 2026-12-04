---
name: "CurlGo"
summary: "Sends HTTP, SSE and WebSocket requests from a small local client with environments, secrets and curl or Postman import."
category: "Developer tools"
tags:
  - api-client
  - http
  - developer-utilities
alternativeTo:
  - postman
repository: "https://github.com/echoVic/curlgo"
website: "https://github.com/echoVic/curlgo"
license: "MIT"
licenseUrl: "https://github.com/echoVic/curlgo/blob/main/LICENSE"
download: "https://github.com/echoVic/curlgo/releases/latest"
macos: "12"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/echoVic/curlgo"
  - "https://github.com/echoVic/curlgo/blob/main/LICENSE"
  - "https://github.com/echoVic/curlgo/blob/main/README.en.md"
  - "https://github.com/echoVic/curlgo/releases/tag/v0.2.2"
  - "https://www.postman.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/echoVic/curlgo/blob/main/assets/brand/icon.icns
    credit: CurlGo contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

CurlGo sends an API request the moment it opens. There is no account to create and no project to set up first. Pick a method, type a URL, add query parameters, headers and a body, and the response comes back formatted as JSON or XML with its headers and timing. Requests can be cancelled or given a timeout.

- Server-Sent Events work over GET or POST, and WebSocket connections send text and show binary messages as base64.
- Environments hold `{{name}}` variables, global headers and a shared cookie jar.
- Secret variables are encrypted, with the master key kept in the macOS Keychain.
- Bearer, Basic and API key auth are built in, and assertions on status, headers or JSON fields report a result per rule.
- Pasted curl commands and Postman v2.1 or Bruno collections import after a preview, and requests export back to curl.

Postman covers far more ground, with team workspaces, cloud sync and test scripts. CurlGo keeps everything in a local workspace file, never runs collection scripts and has no GraphQL, gRPC or OAuth support. Raw bodies are capped at 1 MiB and captured responses at 4 MiB.

The interface is in Simplified Chinese only, and the project also keeps an English README. A separate `curlgo` command-line tool runs saved requests and prints JSON. Version 0.2.2 is for Apple silicon Macs on macOS 12 or later, and it is signed and notarized. Intel Macs and Linux need a build from source.

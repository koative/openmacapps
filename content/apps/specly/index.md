---
name: "Specly"
summary: "Sends REST, GraphQL and WebSocket requests and checks every response against your live OpenAPI spec."
category: "Developer tools"
tags:
  - "api-client"
  - "api"
  - "http"
  - "testing"
  - "proxy"
  - "mcp"
alternativeTo:
  - "postman"
repository: "https://github.com/speclyapp/specly"
website: "https://specly.app"
license: "AGPL-3.0"
licenseUrl: "https://github.com/speclyapp/specly/blob/main/LICENSE"
download: "https://github.com/speclyapp/specly/releases/latest"
freeDownload: true
macos: "14"
arch: "apple-silicon"
notarized: false
homebrew: "speclyapp/tap/specly"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/speclyapp/specly"
  - "https://specly.app"
  - "https://github.com/speclyapp/specly/blob/main/COMMERCIAL-LICENSE.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/speclyapp/specly/releases/download/v0.6.1/Specly-0.6.1-arm64.dmg
    credit: Specly contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Specly sends an API request and compares the answer with your OpenAPI document as soon as it arrives. A wrong type, a missing field or an unknown enum value is marked in the response. When the spec itself changes, Specly fetches it again and helps you bring saved requests up to date.

Requests cover REST, GraphQL with a schema explorer, server-sent events and WebSocket. Collections are plain YAML files that can live in a Git repository, and secrets go to the macOS Keychain.

- The Collection Runner repeats a sequence with rows from CSV or JSON and exports JUnit, JSON or Markdown reports.
- Scripts before and after a request use the familiar `pm.*` calls, inside a sandbox with CPU and memory limits.
- A local capture proxy records HTTP and HTTPS traffic after you trust its certificate.
- An MCP server lets coding agents run requests without seeing the credentials.
- Collections import from Postman, Bruno, Yaak and Paw, or from a cURL command.

Postman keeps collections in an account and syncs them through its cloud. Specly has no account at all, and sharing happens through Git. The developers say it sends no telemetry.

Preview releases are ad-hoc signed and not notarized. After a manual install macOS may report that the app is damaged, and the documented fix is to clear the quarantine flag with `xattr` in Terminal. The project supports Apple silicon Macs with macOS 14 or later. The `specly` command for continuous integration has to be built from source. The code is under the AGPL, with a commercial license as an alternative for companies.

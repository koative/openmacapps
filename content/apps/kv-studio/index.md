---
name: "KV Studio"
summary: "Browses go-kv-store keys, inspects binary-safe values, runs RESP2 commands, and manages a local kv-server on macOS."
category: "Developer tools"
tags:
  - databases
  - network
  - native
repository: "https://github.com/Aybavs/KV-Studio"
website: "https://github.com/Aybavs/KV-Studio"
license: "MIT"
licenseUrl: "https://github.com/Aybavs/KV-Studio/blob/main/LICENSE"
download: "https://github.com/Aybavs/KV-Studio/releases/latest"
arch: both
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/Aybavs/KV-Studio"
  - "https://github.com/Aybavs/KV-Studio/blob/main/LICENSE"
  - "https://github.com/Aybavs/KV-Studio/releases/latest"
---

Inspect raw byte values and run RESP2 commands against a `go-kv-store` server without installing a separate Redis client. KV Studio speaks RESP2 directly from Swift and bundles `kv-server`, letting you start a local server immediately or connect elsewhere.

- Scroll keys over `SCAN` with server-side `MATCH` search, viewing values as text, formatted JSON, or hex without corrupting `NUL`, `CRLF`, or invalid UTF-8.
- Send RESP2 commands on a separate console connection so long browses never block commands.
- Start, stop, and restart the managed local `kv-server`, inspect its PID and endpoint, and search or pause its live logs.
- Probe existing servers with `PING`, `DBSIZE`, and `SCAN 0 COUNT 1` before connecting; disconnecting leaves the process running.
- Verify downloaded updates against SHA-256 and roll back automatically if a new backend fails to start.

KV Studio never claims a port it does not own and never signals a process it cannot prove is its own. Limits include one managed local server at a time, no custom data directory, no TLS or authentication UI, no RESP3, no Pub/Sub, and no general Redis support.

It requires macOS 14 or later as a signed, notarized universal binary for Apple silicon and Intel, licensed under MIT. Local server data lives under `~/Library/Application Support/KV Studio/`. Update checks run on launch or on demand.

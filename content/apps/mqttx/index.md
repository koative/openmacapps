---
name: "MQTTX"
summary: "A desktop MQTT 5.0 client for opening several broker connections and testing publish and subscribe flows."
category: "Developer tools"
tags:
  - network
  - testing
  - cross-platform
repository: https://github.com/emqx/MQTTX
website: https://mqttx.app
license: "Apache-2.0"
licenseUrl: https://github.com/emqx/MQTTX/blob/main/LICENSE
download: https://mqttx.app/downloads
arch: both
freeDownload: true
homebrew: "mqttx"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/emqx/MQTTX
  - https://github.com/emqx/MQTTX/blob/main/LICENSE
  - https://github.com/emqx/MQTTX/releases
  - https://formulae.brew.sh/cask/mqttx
  - https://mqttx.app/downloads
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/emqx/MQTTX/main/public/icons/mac/Icon.icns
    credit: "EMQ Technologies"
    license: "Apache-2.0; upstream project asset, trademarks retained"
---

When you debug IoT devices or broker rules, MQTTX opens several MQTT connections side by side in a chat-style view. Sent and received messages appear in order for each connection, and you can also run a companion CLI or a WebSocket browser client from the same project.

- Connects over TCP, TLS, WebSocket, or secure WebSocket using MQTT 3.1, 3.1.1, and 5.0, including user properties and SCRAM authentication.
- Encodes and decodes Plaintext, JSON, Base64, Hex, CBOR, MsgPack, Protobuf, and Avro payloads, and decompresses incoming GZIP messages.
- Organizes connections into groups, searches history, runs scripts and timed publishes, and inspects messages with a Topic Tree, Dashboard, and Payload Inspector.
- Imports and exports connections as JSON, CSV, Excel, XML, or YAML; JSON backups keep connection groups.

Mac builds are shipped for both Apple silicon and Intel via GitHub Releases and Homebrew. The project includes an optional MQTTX Agent that runs tool calls and connects to MCP servers to create connections, publish messages, or inspect topics. By default it asks before making changes. Auto mode skips those prompts, except script tests always require approval.

If you enable MQTTX Agent, your chats and tool results are sent to the model provider you configure, so keep secrets out of those prompts.

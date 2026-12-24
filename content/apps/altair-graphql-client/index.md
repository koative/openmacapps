---
name: "Altair GraphQL Client"
summary: "A GraphQL client for writing queries, browsing schema docs, testing subscriptions and saving collections."
category: "Developer tools"
tags:
  - api-client
  - api
  - graphql
  - testing
  - cross-platform
repository: https://github.com/altair-graphql/altair
website: https://altairgraphql.dev
license: "MIT"
licenseUrl: https://github.com/altair-graphql/altair/blob/master/LICENSE
download: https://github.com/altair-graphql/altair/releases
arch: both
homebrew: "altair-graphql-client"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/altair-graphql/altair
  - https://github.com/altair-graphql/altair/blob/master/LICENSE
  - https://github.com/altair-graphql/altair/releases
  - https://altairgraphql.dev
  - https://altairgraphql.dev/cloud
assets:
  - path: ./assets/icon.png
    source: https://github.com/altair-graphql/altair/blob/master/packages/altair-electron/resources/icon.png
    credit: "Altair GraphQL Client contributors"
    license: "MIT; upstream project asset, trademarks retained"
---

Write and debug GraphQL queries against an API, then inspect responses beside the generated schema documentation. You can add variables and headers, run mutations with schema-aware autocompletion, and test both subscriptions and file uploads in the same workspace.

Organize related requests into separate windows and saved collections. Environments hold reusable values like base URLs or tokens, while pre-request and post-request scripts automate steps such as fetching an auth token. Plugins and themes let you extend and adjust the interface.

On macOS, Altair GraphQL Client ships separate downloads for Apple silicon and Intel Macs as both DMG and ZIP archives. The project is MIT-licensed and actively updated, with Windows and Linux builds alongside the Mac release. You can also run it as a Chrome or Firefox extension, install it from Snapcraft, or add its Express middleware from npm. Documentation lives on the project site, community help is on Discord and in the repository guide, and the backend API can be built from the Dockerfile.

---
name: "PaperPull"
summary: "Downloads years of statements, receipts and tax forms from banks, cards and stores as PDFs after you sign in yourself."
category: "Productivity"
tags:
  - finance
  - pdf
  - documents
  - automation
  - self-hosted
repository: "https://github.com/rheeloaded/paperpull"
website: "https://paperpull.net"
license: "AGPL-3.0"
licenseUrl: "https://github.com/rheeloaded/paperpull/blob/main/LICENSE"
download: "https://github.com/rheeloaded/paperpull/releases/latest"
macos: "11.3"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/rheeloaded/paperpull"
  - "https://github.com/rheeloaded/paperpull/blob/main/LICENSE"
  - "https://github.com/rheeloaded/paperpull/releases/tag/v0.73.0"
  - "https://paperpull.net"
---

PaperPull collects the statements, receipts, pay stubs and tax forms that banks, card issuers, employers, stores and utilities keep in their online accounts, and saves them as PDFs in folders on your Mac. You pick a provider in its control panel and press Open sign-in window. A real browser window opens on the provider's own login page, where you type your password and answer the two-factor prompt. PaperPull then attaches to that window and downloads what your account can see.

There is no password field anywhere in the app. Each provider module only presses controls it recognises and refuses anything that would pay, transfer or change a setting. When a site shows a code request or a robot check, the run stops and waits for you, so it never runs unattended.

The provider list covers more than 90 services, mostly in the United States, such as Chase, American Express, Amazon and Costco. Later runs fetch only what is new and look for gaps in the archive. A spreadsheet step reads the transactions out of bank and card statements and checks each one against its printed balances. Receipts become one table of everything you bought.

Sign-in needs a Chromium-family browser such as Chrome, Edge or Brave. Safari and Firefox cannot be driven. The same program also runs as a Docker image for a home server, where it can hand new documents to Paperless-ngx.

PaperPull has separate downloads for Apple silicon and Intel Macs, both signed and notarized. The Apple silicon build needs macOS 11.3 or later. Providers may not allow automated tools in their terms, and an account can be locked.

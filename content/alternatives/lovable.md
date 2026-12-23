---
name: Lovable
vendor: Lovable Labs
website: https://lovable.dev/
category: AI
summary: Builds full-stack web and phone apps from a description in a chat, then hosts the published result.
sources:
  - https://docs.lovable.dev/introduction/welcome
  - https://docs.lovable.dev/integrations/desktop-app.md
  - https://docs.lovable.dev/features/code-mode.md
verified: '2026-12-23'
---

Describe an app in a chat and Lovable writes it, adds a database and sign-in, and hosts it at a live address. It is aimed at people who want working software without setting up a project. The Mac app needs macOS 13 or later, and its agent needs an internet connection.

Dyad is the closest match. It also turns a chat into a web app, but the code sits in a folder on your Mac. You choose the model, from your own API key to a local one in Ollama. It needs Node.js installed. bolt.diy shows a code editor and terminal beside the chat and deploys to Netlify, Vercel or GitHub Pages; its download is for Apple silicon only and is not notarized. Ironsmith builds something else from the same kind of prompt: small SwiftUI apps for the Mac itself, on macOS 26 or later.

None of them hosts your app. You arrange the database and the web host yourself, which Lovable folds into one account.

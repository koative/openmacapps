---
name: "dashAI"
summary: "Trains, compares and explains machine learning models from a window, with no code to write."
category: "AI"
tags:
  - data-analysis
  - machine-learning
  - local-ai
  - visualization
  - language-models
repository: "https://github.com/DashAISoftware/dashAI"
website: "https://www.dash-ai.com/"
license: "MIT"
licenseUrl: "https://github.com/DashAISoftware/dashAI/blob/production/LICENSE"
download: "https://github.com/DashAISoftware/dashAI/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/DashAISoftware/dashAI"
  - "https://github.com/DashAISoftware/dashAI/blob/production/LICENSE"
  - "https://github.com/DashAISoftware/dashAI/releases/tag/v0.11.0"
  - "https://docs.dash-ai.com/"
  - "https://www.dash-ai.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/DashAISoftware/dashAI/blob/production/installer/dashAI.icns
    credit: dashAI contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

dashAI takes you from a table of data to a trained model by filling in forms. Load a dataset, look at its columns, choose what to predict and pick several models to train. The results are compared side by side, and explanation tools show which columns influenced a prediction.

- Tasks include classification, clustering and forecasting, along with work on text such as translation.
- Notebooks collect the steps that explore and convert a dataset.
- Documents can be imported and used as a source for a chat with a language model.
- Language models in GGUF format run on the computer.
- Plugins add further models and tasks, and a trained model can be exported.

The project is written by students and researchers at two Chilean universities, the University of Chile and UTFSM, and the documentation includes tutorials for people new to the subject. It can be read in English and Spanish.

On the Mac everything is calculated on the processor. The graphics chip is not used by the installer build, so large networks train slowly. Data stays on the computer, while models from Hugging Face are downloaded when you select them.

The download is a disk image of about 526 MB, because it carries its own copy of Python and the machine learning libraries. It opens the interface in its own window. Version 0.11.0 needs an Apple silicon Mac with macOS 14 or later, and there is no Intel version of the Mac app. The program is under active development, so keep copies of important data and results.

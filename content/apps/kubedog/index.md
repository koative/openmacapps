---
name: "Kubedog"
summary: "Shows failing Kubernetes workloads and compares logs from up to four pods across a shared timeline."
category: "Developer tools"
tags: ["kubernetes", "containers", "monitoring", "logs", "cross-platform"]
repository: "https://github.com/pezzking/kubedog"
website: "https://pezzking.github.io/kubedog/"
license: "Apache-2.0"
licenseUrl: "https://github.com/pezzking/kubedog/blob/main/LICENSE"
download: "https://github.com/pezzking/kubedog/releases/latest"
freeDownload: true
macos: "11"
arch: "apple-silicon"
notarized: true
homebrew: "pezzking/tap/kubedog-app"
featured: false
added: "2026-12-27"
verified: "2026-12-27"
icon: ./assets/icon.png
screenshots:
  - src: ./assets/overview.png
    alt: "The Workloads overview shows a failing deployment and a warning about a container restart."
    source: https://github.com/pezzking/kubedog/blob/main/docs/images/overview.png
    credit: Kubedog contributors
  - src: ./assets/logs.png
    alt: "A pod log stream with timestamps, a text filter and counts by severity."
    source: https://github.com/pezzking/kubedog/blob/main/docs/images/logs.png
    credit: Kubedog contributors
sources:
  - https://github.com/pezzking/kubedog
  - https://github.com/pezzking/kubedog/blob/main/LICENSE
  - https://github.com/pezzking/kubedog/releases/tag/v0.24.1
  - https://github.com/pezzking/kubedog/blob/main/docs/FEATURES.md
  - https://github.com/pezzking/homebrew-tap/blob/main/Casks/kubedog-app.rb
assets:
  - path: ./assets/icon.png
    source: https://github.com/pezzking/kubedog/blob/main/assets/icons/kubedog-256.png
    credit: Kubedog contributors
    license: "Apache-2.0; upstream app icon, trademarks retained"
  - path: ./assets/overview.png
    source: https://github.com/pezzking/kubedog/blob/main/docs/images/overview.png
    credit: Kubedog contributors
    license: Apache-2.0
  - path: ./assets/logs.png
    source: https://github.com/pezzking/kubedog/blob/main/docs/images/logs.png
    credit: Kubedog contributors
    license: Apache-2.0
---

Open a Kubernetes cluster in Kubedog and select Workloads to see which deployments are failing and what warnings appeared before the last restart. Select a pod to inspect its containers, network connections and logs.

When several replicas fail around the same time, select up to four pods and open Logs. Scroll through their output side by side or merge the streams by timestamp. The merged view helps you tell which pod reported an error first. Looking for a request ID? Press Command-F, enter the ID and choose Highlight only to keep the surrounding lines visible.

Kubedog reads your kubeconfig and uses `kubectl` or OpenShift’s `oc` to reach live clusters. The free, notarized Mac download runs on Apple silicon with macOS 11 or later. A sample cluster lets you explore the controls before connecting to your own infrastructure.

With several clusters open, press Command-K and type a resource name to find it across contexts. Lock production for the session. Your test cluster stays editable. Before applying a change, Kubedog asks you to confirm the target cluster and affected resources.

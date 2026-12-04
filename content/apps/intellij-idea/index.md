---
name: "IntelliJ IDEA (open-source build)"
summary: "Edits, refactors, builds and debugs Java and Kotlin projects, built by JetBrains from the open IntelliJ source code."
category: "Developer tools"
tags:
  - ide
  - code-editor
  - debugging
  - git
  - cross-platform
repository: "https://github.com/JetBrains/intellij-community"
website: "https://www.jetbrains.com/idea/"
license: "Apache-2.0"
licenseUrl: "https://github.com/JetBrains/intellij-community/blob/master/LICENSE.txt"
download: "https://github.com/JetBrains/intellij-community/releases"
arch: both
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/JetBrains/intellij-community"
  - "https://github.com/JetBrains/intellij-community/blob/master/LICENSE.txt"
  - "https://github.com/JetBrains/intellij-community/releases/tag/idea%2F2026.3.1"
  - "https://lp.jetbrains.com/intellij-idea-unified-faq/"
  - "https://blog.jetbrains.com/idea/2025/07/intellij-idea-moves-to-the-unified-distribution/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/JetBrains/intellij-community/blob/master/build/idea-community-images/mac/product.icns
    credit: JetBrains s.r.o.
    license: Trademark of JetBrains s.r.o.; not covered by the Apache-2.0 code license
icon: ./assets/icon.png
---

The open-source build of IntelliJ IDEA is the Java and Kotlin IDE compiled only from the public IntelliJ code. You open a Maven or Gradle project, and the IDE indexes it for code completion, navigation, inspections, refactoring, a debugger, test runners and Git. JetBrains builds it with GitHub Actions and posts each version on the repository's releases page next to the matching PyCharm build.

It took the place of IntelliJ IDEA Community Edition, which stopped shipping as a separate product with version 2025.3. JetBrains now offers one unified IntelliJ IDEA download, free to use, in which the former paid features need a subscription. The open-source build leaves out the closed components of that download, including:

- Backup and Sync, and Code With Me;
- AI Assistant and AI ranking of completion results;
- LSP support, Package Checker and the Qodana plugin;
- the Japanese, Korean and Chinese language packs, and Kotlin Notebook.

Several of these come back as plugins from JetBrains Marketplace. Installing a paid plugin also adds JetBrains' licensing plugin and asks you to accept the Marketplace terms.

The source code is under the Apache 2.0 licence. The compiled build comes with JetBrains' Open-Source Build Terms, which permit update checks and an anonymous instance report with the product version and operating system. Release 2026.3.1 has separate disk images for Apple silicon and Intel Macs. Each download is about 800 MB.

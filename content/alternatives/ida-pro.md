---
name: IDA Pro
vendor: Hex-Rays
website: https://hex-rays.com/ida-pro
category: Developer tools
summary: A disassembler, decompiler and debugger for studying compiled programs, with support for more than 70 processor families.
sources:
  - https://hex-rays.com/ida-pro
  - https://github.com/NationalSecurityAgency/ghidra
verified: '2026-12-23'
---

Reverse engineers use IDA Pro to turn a compiled program back into annotated assembly and readable pseudocode, then debug and script it. It runs on macOS, Linux and Windows and reads more than 70 processor families. The number of decompilers depends on the edition.

Cutter is the nearest thing to it as a Mac app. It shows disassembly, graphs, strings and types, includes Ghidra's decompiler without needing Java, and takes Python or C++ plugins; its debugger is still marked beta. Eleven opens Mach-O, ELF, PE and Android APK files and puts an AI agent beside the code to rename functions and propose patches. It needs Apple silicon and an agent such as Claude or Codex.

Ghidra itself runs on a Mac too, but as a folder you start from a script after installing a Java kit, so it is not listed. Hex-Rays' own decompilers remain exclusive to IDA.

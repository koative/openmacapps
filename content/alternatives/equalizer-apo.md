---
name: Equalizer APO
vendor: Jonas Thedering
website: https://sourceforge.net/projects/equalizerapo/
category: Media
summary: A system-wide parametric and graphic equalizer for Windows that applies filters, presets and VST plugins to all audio output.
sources:
  - https://sourceforge.net/projects/equalizerapo/
verified: '2026-12-04'
onMac: false
---

Equalizer APO hooks into the Windows audio engine as an Audio Processing Object, so every app's sound passes through the filters you set. It takes any number of parametric or graphic filters on any channel count, loads VST plugins and keeps latency and CPU use low. It is open source under the GPL, but it is built on that Windows interface and has no Mac version.

The apps below each put a system-wide equalizer on the Mac's output. SystemEQ adds calibration tools and room tuning to its parametric bands, and Lurar captures audio through a process tap so no virtual driver is needed. SoundMax keeps a separate EQ for each output device but routes sound through BlackHole. jdsp4mac is closest to Equalizer APO's plugin side, running the JamesDSP engine with a convolver, crossfeed and AutoEq profiles.

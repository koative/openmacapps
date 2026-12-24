---
name: "Gqrx"
summary: "A software-defined radio receiver for RTL-SDR, HackRF, Airspy and similar hardware, built on GNU Radio and Qt."
category: "Utilities"
tags: ["sdr", "radio", "cross-platform"]
repository: "https://github.com/gqrx-sdr/gqrx"
website: "https://gqrx.dk"
license: "GPL-3.0"
licenseUrl: "https://github.com/gqrx-sdr/gqrx/blob/master/COPYING"
download: "https://github.com/gqrx-sdr/gqrx/releases/latest"
arch: both
homebrew: "gqrx"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/gqrx-sdr/gqrx", "https://github.com/gqrx-sdr/gqrx/blob/master/COPYING", "https://github.com/gqrx-sdr/gqrx/releases", "https://gqrx.dk/download"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/gqrx-sdr/gqrx/blob/master/resources/icons/gqrx.icns", "credit": "Gqrx contributors", "license": "GPL-3.0; upstream project asset, trademarks retained"}]
---

Plug in a supported radio receiver to listen to AM, FM, and SSB audio or run an FFT-only instrument on your Mac with Gqrx. Built on GNU Radio and Qt, it exposes network sockets so external programs can control the receiver, including multiple simultaneous clients that can start or stop I/Q recording.

You need compatible hardware to use Gqrx, since it works with devices supported by gr-osmosdr, including RTL-SDR, Airspy, HackRF, BladeRF, Funcube Dongle, RFSpace, USRP, and SoapySDR. On first launch, a device configuration dialog tries to discover connected hardware automatically. If your device does not appear, its driver may not be bundled in the binary distribution. You can verify the hardware with tools like rtl_test, airspy_rx, hackrf_transfer, or qthid.

Before running Gqrx, the README strongly recommends running volk_profile to enable processor-specific optimizations for better performance. If you use multiple devices or setups, load separate configurations from the interface or with the -c command line flag. You can also turn on debug logging with the QT_LOGGING_RULES environment variable.

Separate disk images are published for Apple silicon and Intel Macs, and MacPorts and Homebrew also carry packages. If you build from source, you need GNU Radio, Qt, CMake, gr-osmosdr, and the drivers for your hardware.

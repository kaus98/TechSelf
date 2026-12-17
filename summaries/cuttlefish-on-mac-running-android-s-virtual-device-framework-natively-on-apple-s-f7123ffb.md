---
title: "Cuttlefish on Mac: Running Android’s Virtual Device Framework Natively on Apple Silicon"
article: "cuttlefish-on-mac-running-android-s-virtual-device-framework-natively-on-apple-s-f7123ffb.md"
source: "Meta Engineering"
url: "https://engineering.fb.com/2026/11/13/android/cuttlefish-on-mac/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:52:27+00:00"
---

# Summary: Cuttlefish on Mac: Running Android’s Virtual Device Framework Natively on Apple Silicon

## Summary
Meta ported Cuttlefish, the AOSP's high-fidelity virtual device framework, to run natively on Apple Silicon for macOS developers. This effort addressed fragmentation caused by maintaining dual platforms (Cuttlefish on Linux and Goldfish elsewhere), which previously strained resources and confused developers. The outcome is a unified, high-fidelity development environment, allowing engineers to run the exact same virtual devices used in CI across all platforms.

## Key points
- Cuttlefish provides high-fidelity emulation by booting identical system images to real hardware, surpassing lightweight emulators like Goldfish.
- The porting required reviving QEMU support and tackling three main macOS gaps: making `vhost-user` portable, integrating with `Hypervisor.framework` (HVF), and enabling native display/signing paths.
- Key technical changes included relaxing build restrictions on `vhost-user` components and increasing memory-region tracking slots in QEMU’s HVF backend.
- Native display support was achieved via QEMU’s Cocoa display, adding features like BGRA Pixel Format support and Mouse-Click-as-Touch.
- The project resulted in reduced maintenance, eliminated redundant tooling, and ensured consistency across CI and local development.
- The unified platform supports advanced features like Bluetooth, Wi-Fi, Cellular, 3D graphics, and OTA update testing.
- Meta is distributing the work via `qemu-wearables` (a fork) and `cuttlefish-wearables` (patch files).

## Why it matters
Software engineers and data practitioners working on Android development, especially those using Apple Silicon Macs, should care because this provides a single, high-fidelity platform for consistent testing and rapid iteration. This eliminates the need to manage two separate emulator targets, ensuring development matches production environments.

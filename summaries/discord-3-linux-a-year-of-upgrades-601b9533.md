---
title: "Discord <3 Linux: A Year of Upgrades"
article: "discord-3-linux-a-year-of-upgrades-601b9533.md"
source: "Discord Engineering"
url: "https://discord.com/blog/discord-linux-a-year-of-upgrades"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:57:28+00:00"
---

# Summary: Discord <3 Linux: A Year of Upgrades

## Summary
Over the past year, Discord has significantly improved its experience on Linux through major updates, including a new updater, enhanced Wayland support, and better hardware utilization. Key achievements include a self-updating system that uses delta patches for faster updates (averaging 23% faster), and the implementation of Wayland screensharing leveraging PipeWire and hardware encoders. These changes result in a smoother, more integrated experience across various Linux distributions and hardware, making Discord feel more native to the platform.

## Key points
- **New Updater:** Discord now uses a Rust-based updater that installs into the home directory, allowing self-updates without `sudo`.
- **Delta Patches:** Updates arrive as binary diffs (using bsdiff), and unchanged files are skipped, leading to faster updates.
- **Update Speed:** Delta updates on Linux are measured to be about 23% faster due to multithreaded decompression and immediate installation.
- **Wayland Screenshare:** Discord leverages Wayland and PipeWire to capture screen/app shares via system dialogs, feeding frames to hardware encoders (VA-API/NVENC).
- **Hardware Encoding:** Support for more OS- and GPU-supplied hardware video encoding formats is now available for better CPU utilization.
- **Global Keybinds on Wayland:** Discord now correctly handles different desktop portal dialects (e.g., KDE vs. spec) for features like push-to-talk, even when not focused.
- **Future Work:** The next focus is implementing per-app audio sharing on Wayland via xdg-desktop-portal, moving beyond current whole-desktop audio sharing limitations.
- **Package Support:** The download page now offers `.rpm` and `.pkg.tar.zst` alongside `.deb` and `.tar.gz`.

## Why it matters
Software engineers and data practitioners working with Linux environments should care because these updates drastically improve stability, update reliability, and performance. These improvements are crucial for building robust, cross-platform applications that require seamless integration with modern desktop environments.

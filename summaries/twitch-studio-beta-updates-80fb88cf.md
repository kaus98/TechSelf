---
title: "Twitch Studio Beta updates"
article: "twitch-studio-beta-updates-80fb88cf.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2020/04/06/twitch-studio-beta-updates/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:32:43+00:00"
---

# Summary: Twitch Studio Beta updates

## Summary
Twitch Studio, a free streaming software designed for new streamers, has been updated with four new features: one-click green screen, Chrome browser window capture, Vulkan game capture, and multiple audio source support. The one-click green screen automatically optimizes chroma key settings by sampling the image and plotting chrominance values in UV-colorspace. These updates aim to streamline the streaming experience, and support for the software will be discontinued after May 30, 2024.

## Key points
- **One-Click Green Screen:** Automatically configures chroma key settings by sampling background pixels and using UV-colorspace clustering to determine target color and similarity value.
- **Chrome Capture:** Improves window capture reliability by utilizing the `PrintWindow` API with an undocumented `PW_RENDERFULLCONTENT` flag, solving issues with modern rendering methods like those in Chrome.
- **Vulkan Game Capture:** Supports game capture for games using the Vulkan graphics API by leveraging its layer system to streamline the process, bypassing complex code injection.
- **Multiple Audio Sources:** The underlying audio system was refactored to allow monitoring of all input and output devices, moving beyond the initial single mic/single desktop audio model.
- **Discontinuation Date:** Support for Twitch Studio will end after May 30, 2024.
- **Availability:** The updates are available in Twitch Studio Beta.

## Why it matters
Software engineers and data practitioners should care because these updates showcase advanced implementation techniques in real-time media processing, including image processing algorithms (chroma key optimization) and API utilization (enhanced window capture).

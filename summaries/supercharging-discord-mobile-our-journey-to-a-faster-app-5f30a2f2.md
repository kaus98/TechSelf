---
title: "Supercharging Discord Mobile: Our Journey to a Faster App"
article: "supercharging-discord-mobile-our-journey-to-a-faster-app-5f30a2f2.md"
source: "Discord Engineering"
url: "https://discord.com/blog/supercharging-discord-mobile-our-journey-to-a-faster-app"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:20:22+00:00"
---

# Summary: Supercharging Discord Mobile: Our Journey to a Faster App

## Summary
Discord has significantly boosted the performance of its mobile clients by optimizing core components like the server list, chat list, and emoji picker. Key achievements include reducing median startup times by half in 2023, achieving up to a 60% reduction in slow frames in the chat list, and eliminating blanking issues across various pickers. These optimizations, driven by architectural changes and native implementations, result in a noticeably faster and smoother experience, especially for power users.

## Key points
- The Android client transitioned to React Native in 2022, leading to performance trade-offs that were subsequently addressed.
- The server list was virtualized, yielding a 14% memory reduction and 10% startup time decrease for users with 100+ servers.
- Chat list optimizations included recycling mechanisms for components and lazy inflation loading, resulting in up to a 60% reduction in slow frames.
- The Android emoji picker was rebuilt natively to eliminate blank frames during scrolling, even on budget devices.
- Animated emojis now support WebP format, allowing low-end devices to render them at 60 fps.
- Discord moved from Shopify's FlashList to a refactored internal "FastList" (and subsequently "FastestList") to eliminate blanking on low-end Android devices.
- The iOS Media Picker was improved by using `PHImageRequestOptionsDeliveryModeOpportunistic` and optimizing preview resolution to eliminate 4.5 seconds of preview generation time.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a comprehensive, multi-faceted approach to mobile performance tuning—moving from general architectural shifts to highly specific component optimizations. It provides concrete examples of how virtualization, native integration, and media format changes directly impact user experience metrics.

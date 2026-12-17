---
title: "Discord Patch Notes: December 8, 2025"
article: "discord-patch-notes-december-8-2025-bbde16bc.md"
source: "Discord Engineering"
url: "https://discord.com/blog/discord-patch-notes-december-8-2025"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:57:47+00:00"
---

# Summary: Discord Patch Notes: December 8, 2025

## Summary
This patch introduces significant improvements across performance, reliability, and usability, notably refactoring the media upload client with Rust-based retry logic, which yielded an average latency improvement of 15% (21% on iOS). Key updates include a redesign of Desktop User Settings and substantial CDN configuration changes that boosted video embed P90 latency by 54% (from 600ms to 275ms). The outcome is a more stable, faster, and easier-to-navigate Discord experience across mobile and desktop platforms.

## Key points
- Media upload client refactored with Rust-based retry logic and file upload resumption support.
- Desktop User Settings were redesigned to improve discoverability, with positive metric validation.
- CDN changes improved video embed startup times: P90 latency improved 54% (600ms $\rightarrow$ 275ms) and P95 improved 47% (1,250ms $\rightarrow$ 658ms).
- Mobile apps were updated from React Native 0.78 to 0.81.4, and the Desktop app upgraded to Electron 37.
- Numerous fixes address specific bugs across Chat, Activities/Apps, Audio/Video, Media, and Accessibility features.
- Accessibility enhancements include improved screen reader announcements for statuses, message origins, and better handling of "Turn on notifications" buttons.
- Specific fixes include supporting hardware accelerated video encoding for AMD on Linux (via VAAPI) and enabling video zoom on Go Live streams.

## Why it matters
Software engineers and data practitioners should care because these changes provide concrete performance metrics (latency improvements) and architectural updates (Rust refactoring, Electron upgrade) that directly impact application quality and responsiveness.

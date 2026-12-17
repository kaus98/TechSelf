---
title: "Bringing DAVE to All Discord Platforms"
article: "bringing-dave-to-all-discord-platforms-c2486d37.md"
source: "Discord Engineering"
url: "https://discord.com/blog/bringing-dave-to-all-discord-platforms"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:38:19+00:00"
---

# Summary: Bringing DAVE to All Discord Platforms

## Summary
DAVE, Discord's protocol for end-to-end encryption (E2EE) for audio and video calls, is being rolled out across all remaining platforms, including browsers, consoles, and the Social SDK. Starting March 1st, 2026, only clients and apps supporting DAVE will be able to participate in Discord calls, completing the transition to E2EE as the standard. Technical challenges included resolving a Firefox deadlock issue and balancing performance trade-offs between WebAssembly and SubtleCrypto in browsers.

## Key points
- DAVE provides E2EE for tens of millions of Discord calls daily and is now expanding to browsers, consoles, and the Social SDK.
- A hard deadline of March 1st, 2026, mandates DAVE support for participation in all Discord calls.
- Browser support utilizes the WebRTC Encoded Transform API, and a specific deadlock issue in Firefox required building from source to patch.
- Encryption and decryption are handled by dedicated Web Workers, which maintain context using the SSRC to identify symmetric keys.
- WebAssembly (WASM) was chosen for implementation to leverage battle-tested C++ code and achieve near-native performance for complex byte-level parsing.
- Benchmarks showed Audio encryption was 28% faster with WASM compared to SubtleCrypto, while Video encryption was 192% slower.
- Xbox support is beginning, and PlayStation support will follow their next system update.
- Stage channels will use transport encryption but will not be fully end-to-end encrypted due to their scaling architecture.

## Why it matters
Software engineers and data practitioners should care because this mandates adopting DAVE-compatible libraries or updating applications to ensure continued connectivity to Discord voice channels post-March 2026.

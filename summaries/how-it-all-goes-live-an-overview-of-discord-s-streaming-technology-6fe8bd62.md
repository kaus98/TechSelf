---
title: "How It All Goes Live: An Overview of Discord’s Streaming Technology"
article: "how-it-all-goes-live-an-overview-of-discord-s-streaming-technology-6fe8bd62.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-it-all-goes-live-an-overview-of-discords-streaming-technology"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:20:42+00:00"
---

# Summary: How It All Goes Live: An Overview of Discord’s Streaming Technology

## Summary
Go Live is Discord's popular streaming feature, which supports sharing applications, screens, and games across desktop, web, mobile, and console platforms. The technology operates via a multi-process pipeline involving Capture, Encode, Transmission, and Decode stages to handle high-resolution, high-framerate streams. The system dynamically adjusts quality based on estimated network bandwidth, ensuring the stream remains watchable even under suboptimal conditions, leading to a highly resilient user experience.

## Key points
- **Capture:** Uses OS-specific methods, including direct OS hooks or DLL-injection, and has a robust fallback system.
- **Audio Capture:** Captures audio from the shared process and all its children using OS-specific audio APIs.
- **Encoding:** Supports VP8 and H264 codecs, with HEVC and AV1 available on specific platforms, utilizing hardware encoders when possible.
- **Dynamic Quality:** The encoder adjusts quality (framerate, resolution, image quality) in real-time based on estimated network bandwidth.
- **Transmission:** Streams are routed through Discord's backend, hiding IP addresses, and the stream rate is constrained by the slowest connected viewer.
- **Decoding:** Audio and video are sent via separate RTP packets, and the codec is renegotiated when users join or leave a call.
- **Performance Metrics:** Key metrics monitored include frame rate, low latency, image quality (VMAF), network utilization, and system CPU/memory usage.

## Why it matters
Software engineers and data practitioners should care because this overview details the complex, real-time trade-offs (e.g., latency vs. dropped frames) required to maintain high-quality streaming under variable network conditions.

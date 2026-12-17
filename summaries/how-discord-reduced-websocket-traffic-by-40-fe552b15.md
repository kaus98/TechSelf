---
title: "How Discord Reduced Websocket Traffic by 40%"
article: "how-discord-reduced-websocket-traffic-by-40-fe552b15.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-reduced-websocket-traffic-by-40-percent"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:21:59+00:00"
---

# Summary: How Discord Reduced Websocket Traffic by 40%

## Summary
Discord aimed to improve client responsiveness by reducing websocket traffic, leading to an experiment comparing zstandard against zlib compression. Initial tests showed zstandard performing worse than zlib, but by implementing streaming compression for zstandard, performance significantly improved. Further tuning and the introduction of dictionaries allowed Discord to push compression ratios even higher, ultimately resulting in a 40% reduction in websocket traffic.

## Key points
- The goal was to reduce client bandwidth usage on iOS and Android by improving gateway connection compression.
- Initial tests showed zstandard performing worse than zlib, with a MESSAGE\_CREATE payload growing from $\sim$250 bytes (zlib) to over 750 bytes (zstandard).
- Implementing streaming compression for zstandard significantly improved performance, dropping MESSAGE\_CREATE payload size from 270 bytes to 166 bytes.
- Zstandard streaming achieved a compression ratio increase from 6 to almost 10 for MESSAGE\_CREATE payloads.
- Tuning focused on chainlog (set to 16), hashlog (set to 16), and windowlog (set to 18) at a compression level of 6.
- Two dictionaries were generated—one for JSON and one for ETF encoding—after collecting and anonymizing 120,000 messages.
- Using the dictionary, a single READY payload (2,517,725 bytes) was compressed down to 306,745 bytes using default zstandard settings.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a successful, multi-stage optimization process (algorithm swap $\rightarrow$ feature addition $\rightarrow$ parameter tuning $\rightarrow$ context injection) that led to a substantial 40% reduction in network traffic.

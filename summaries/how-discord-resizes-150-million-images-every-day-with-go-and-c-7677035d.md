---
title: "How Discord Resizes 150 Million Images Every Day with Go and C++"
article: "how-discord-resizes-150-million-images-every-day-with-go-and-c-7677035d.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-resizes-150-million-images-every-day-with-go-and-c"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:19:12+00:00"
---

# Summary: How Discord Resizes 150 Million Images Every Day with Go and C++

## Summary
Discord handles over one hundred million images daily using an intermediary service, Image Proxy, which was later replaced by Media Proxy to improve performance and add video support. Image Proxy used Python with Pillow-simd, but Media Proxy, built in Go with a custom resizer named Lilliput, achieved significant gains, requiring 60% fewer server instances. Today, Media Proxy handles over 150 million images daily with a median response latency of 85ms.

## Key points
- Image Proxy was the initial service fetching and resizing images for Discord.
- Image Proxy utilized Python and the `pillow-simd` package, accelerating resizing with x86 SSE instructions.
- A caching layer, managed by HAProxy routing to Nginx, implemented request coalescing.
- Media Proxy was rewritten in Go, featuring a custom image resizing package called Lilliput, which wraps OpenCV via Cgo.
- Lilliput was developed to outperform Pillow-simd in key use cases and minimizes garbage creation in Go.
- Media Proxy successfully supports animated GIF resizing (using `giflib`) and extracting the first frame from MP4/WEBM (using `libavcodec`).
- The transition to Media Proxy resulted in 60% fewer server instances needed compared to Image Proxy.
- Media Proxy achieves a median per-image resize of 25ms and a median total response latency of 85ms.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a real-world, high-scale system optimization journey, showcasing the trade-offs between language speed, library performance, and custom implementation necessity.

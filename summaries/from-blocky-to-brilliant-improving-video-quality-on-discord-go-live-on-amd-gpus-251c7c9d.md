---
title: "From Blocky to Brilliant: Improving Video Quality on Discord Go Live on AMD GPUs"
article: "from-blocky-to-brilliant-improving-video-quality-on-discord-go-live-on-amd-gpus-251c7c9d.md"
source: "Discord Engineering"
url: "https://discord.com/blog/from-blocky-to-brilliant-improving-video-quality-on-discord-go-live-on-amd-gpus"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:11:29+00:00"
---

# Summary: From Blocky to Brilliant: Improving Video Quality on Discord Go Live on AMD GPUs

## Summary
Discord improved the video quality of its Go Live feature, particularly on AMD GPUs, by addressing issues with key frame generation and bitrate allocation. Key optimizations included reducing key frames from potentially every second to once per minute and relaxing strict rate-targeting rules. These changes resulted in a massive increase in perceptual quality, leading to an average FPS improvement of 2 frames per second and dropping the percentage of sessions below 50 FPS from 39% to 18%.

## Key points
- Go Live uses custom capture/encoding code integrated with OS/video drivers and WebRTC for transport.
- Initial issues on AMD cards were traced to rapid key frame generation (up to once per second) due to API forcing.
- The first fix involved manually tracking time/frames to ensure a key frame was inserted only every 60 seconds.
- The second fix involved relaxing strict rate-targeting rules, allowing the encoder to spend more bits on key frames and subsequent frames.
- A third issue involved WebRTC frame dropping when the encoder overshot the target bitrate, causing FPS to drop (e.g., 60fps to 30fps).
- The final mitigation involved adding headroom to the encoder to account for the difference between actual and target frame rates.
- The overall outcome was a significant boost in perceptual quality and stability on AMD hardware.

## Why it matters
Software engineers and data practitioners working on real-time streaming, video codecs, or network transport should care because this demonstrates a complex, multi-stage optimization process (key frame timing $\rightarrow$ rate control $\rightarrow$ frame dropper handling) required to achieve high-quality, low-latency performance.

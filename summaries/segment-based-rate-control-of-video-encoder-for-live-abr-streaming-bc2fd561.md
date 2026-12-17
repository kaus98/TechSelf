---
title: "Segment-based rate control of video encoder for live ABR streaming"
article: "segment-based-rate-control-of-video-encoder-for-live-abr-streaming-bc2fd561.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2017/04/04/segment-based-rate-control-of-video-encoder-for-live-abr-streaming-1da5e60a2ec1/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:13:01+00:00"
---

# Summary: Segment-based rate control of video encoder for live ABR streaming

## Summary
Adaptive Bitrate (ABR) streaming relies on encoding video into segments at multiple renditions so players can select the best quality based on bandwidth. While Constant Bitrate (CBR) is simple and Variable Bitrate (VBR) offers better quality, VBR's random segment sizes can cause playback issues. Capped VBR helps by limiting segment size, but the optimal solution is for the encoder to be ABR-aware, running full VBR while guaranteeing constant, equal segment sizes.

## Key points
- ABR streaming splits video into 2-10 second segments encoded at multiple renditions.
- The player selects renditions to maximize quality and ensure uninterrupted playback.
- CBR encoding is simple and ensures equal segment sizes but limits quality.
- VBR encoding provides better, stable quality but generates random segment sizes.
- Capped VBR limits segment size to enable player estimation but compromises quality.
- The ideal method is ABR-aware encoding, running full VBR while maintaining fixed/capped segment sizes.
- Twitch is seeking research on rate-control algorithms suitable for ABR live streaming in VBR mode.
- Development is recommended using the open-source video encoder x264.

## Why it matters
Software engineers and data practitioners working on video delivery systems should care because this research focuses on optimizing the core encoding mechanism to achieve superior video quality and reliability in live ABR streaming.

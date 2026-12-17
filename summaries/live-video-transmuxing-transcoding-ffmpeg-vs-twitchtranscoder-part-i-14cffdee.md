---
title: "Live Video Transmuxing/Transcoding: FFmpeg vs TwitchTranscoder, Part I"
article: "live-video-transmuxing-transcoding-ffmpeg-vs-twitchtranscoder-part-i-14cffdee.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2017/10/10/live-video-transmuxing-transcoding-f-fmpeg-vs-twitch-transcoder-part-i-489c1c125f28/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:45:58+00:00"
---

# Summary: Live Video Transmuxing/Transcoding: FFmpeg vs TwitchTranscoder, Part I

## Summary
Twitch's live video CDN uses a transcoder module to convert incoming RTMP streams into multiple HLS variants (e.g., 1080p, 720p). While FFmpeg can handle this, either by running multiple instances or using a 1-in-N-out configuration, it presents technical limitations regarding segment alignment and computational efficiency. The outcome is that Twitch builds its own in-house transcoder stack to overcome these issues, ensuring optimal quality and performance for its tens of thousands of concurrent streams.

## Key points
- Twitch's CDN ingests live streams via RTMP and outputs them as HLS variants with different bitrates.
- Running FFmpeg in 1-in-1-out mode requires $N$ independent instances for $N$ variants.
- Transmuxing the source stream is efficient but risks losing HLS spec compliance due to segment misalignment.
- For perfect alignment, all variants must be transcoded, which is computationally expensive.
- The 1-in-N-out FFmpeg model results in $N$ decoders, $N$ scalers, and $N$ encoders.
- Redundancy exists, as multiple variants can share components (e.g., 720p60 and 720p30 can share one scaler).
- The article demonstrates FFmpeg commands for both 1-in-1-out and 1-in-N-out configurations.

## Why it matters
Software engineers and data practitioners working on live streaming infrastructure should care because this outlines the trade-offs between using off-the-shelf tools (like FFmpeg) versus building custom solutions for performance and correctness.

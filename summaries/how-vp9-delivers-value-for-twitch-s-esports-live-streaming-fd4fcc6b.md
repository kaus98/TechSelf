---
title: "How VP9 delivers value for Twitch’s esports live streaming"
article: "how-vp9-delivers-value-for-twitch-s-esports-live-streaming-fd4fcc6b.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2018/12/19/how-v-p9-delivers-value-for-twitch-s-esports-live-streaming-35db26f6322f/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:32:38+00:00"
---

# Summary: How VP9 delivers value for Twitch’s esports live streaming

## Summary
VP9 is being implemented on an FPGA platform to provide a superior viewing experience for Twitch's premium esports and partner channels, addressing the compression limits of H.264 for real-time 1080p60 gaming content. The implementation demonstrates that this FPGA-based VP9 encoder can achieve at least a 25% bitrate savings compared to Twitch's current state-of-the-art H.264 encoders. This significant efficiency gain is realized through advanced VP9 features like wider prediction/transform sizes and exhaustive Rate Distortion Optimization (RDO) search, leading to comparable or better video quality at lower bitrates.

## Key points
- The implementation compares a real-time 1080p60 VP9 encoder against an x264 H.264 anchor running on an Intel Xeon E5–2697 V4 CPU.
- The comparison was tested using five challenging 1080p60 gaming clips: EuroTruckSimulator 2, Rust, Witcher 3, CSGO, and Fallout 4.
- Subjectively, VP9 achieved the same or better quality than H.264 at 6Mbps while using only 4.5Mbps.
- Objectively (PSNR/VMAF), VP9 provided an approximate 25% bitrate saving over H.264 in the 4Mbps to 6Mbps range.
- Key VP9 features leveraged include wider prediction block sizes (down to 4x4) and transform sizes (up to 32x32).
- The encoder utilizes a Full Mode Search for Rate Distortion Optimization (RDO) to optimally select prediction and transform modes.
- Rate control optimizations include Enhanced Adaptive Quantization (AQ) with a dual-pass process for scene/lighting analysis.
- The NGCodec VP9 encoder's robust rate control system uses Machine-Learning for bit allocation across frames.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a practical, high-performance implementation of a modern codec (VP9) on specialized hardware (FPGA), providing clear metrics for compression efficiency gains. This informs decisions regarding codec selection for high-throughput, quality-sensitive streaming applications.

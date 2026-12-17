---
title: "Twitch invites you to take on the ICME 2018 Grand Challenge"
article: "twitch-invites-you-to-take-on-the-icme-2018-grand-challenge-7fcbf42e.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2017/12/01/twitch-invites-you-to-take-on-the-icme-2018-grand-challenge-2b3824d3537b/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:32:24+00:00"
---

# Summary: Twitch invites you to take on the ICME 2018 Grand Challenge

## Summary
HTTP streaming is widely used for live broadcasting, but its typical 10–30 second latency is too high for interactive experiences. While chunked transfer coding helps reduce latency by transmitting video segments concurrently, it makes bandwidth estimation difficult for Adaptive Bitrate (ABR) playback algorithms due to noisy, non-deterministic chunk arrival times. The Grand Challenge calls for signal-processing or machine-learning algorithms to accurately estimate download bandwidth from these noisy chunk-based throughput samples.

## Key points
- HTTP streaming (HLS/DASH) is standard for live broadcasting on platforms like Twitch and Twitter.
- Traditional HTTP streaming latency is typically 10–30 seconds, which is often too long for interactivity.
- Chunked transfer coding allows concurrent transmission of video segments, aiding latency reduction.
- In chunked transfer coding, bandwidth calculation is complex because chunk sizes and arrival times are non-deterministic.
- The instantaneous HTTP chunk download speed is calculated as *chunk size / chunk duration*.
- The challenge requires algorithms to estimate bandwidth from noisy samples of this chunk-based download speed.
- Twitch and Twitter are inviting researchers to develop these estimation algorithms using provided datasets.

## Why it matters
Software engineers and data practitioners working on video streaming platforms or ABR systems should care because accurate bandwidth estimation is essential for building high-performing, low-latency live streaming experiences.

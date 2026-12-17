---
title: "Zoom Scribe API: introducing Live mode - Zoom Developer Blog"
article: "zoom-scribe-api-introducing-live-mode-zoom-developer-blog-cfa80b23.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/introducing-scribe-live-api/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:47:53+00:00"
---

# Summary: Zoom Scribe API: introducing Live mode - Zoom Developer Blog

## Summary
Zoom AI Services' Scribe API now includes Live mode, enabling real-time transcription for interactive applications and voice agents. This mode utilizes a secure WebSocket connection where audio is streamed as binary messages, and Scribe returns transcript segments after each speech turn. This addition complements existing Fast (synchronous) and Batch (asynchronous) modes, allowing developers to manage transcription across the entire audio workflow from the first word to large archives.

## Key points
- Live mode provides real-time transcription via a secure WebSocket connection.
- Fast mode handles synchronous transcription for immediate results from individual files.
- Batch mode processes large collections of audio asynchronously via storage jobs.
- The workflow involves sending a `session.update` message (specifying language/format), streaming 16-bit, 16 kHz, mono PCM audio, and handling events like `transcription.completed`.
- Key events include `input_audio_buffer.speech_started` and `input_audio_buffer.speech_stopped`.
- For browser capture, a backend WebSocket proxy is recommended to securely manage the JWT authorization.
- Developers can combine modes, such as using Live for conversation and Batch for QA.

## Why it matters
Software engineers and data practitioners should care because Live mode allows for immediate, event-driven transcription experiences, which is crucial for building responsive voice agents and conversational interfaces.

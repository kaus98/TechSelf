---
title: "Live escalation recaps using Zoom Speech Summarizer - Zoom Developer Blog"
article: "live-escalation-recaps-using-zoom-speech-summarizer-zoom-developer-blog-aa64e69c.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/live-escalation-recap-with-speech-summarizer/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:45:44+00:00"
---

# Summary: Live escalation recaps using Zoom Speech Summarizer - Zoom Developer Blog

## Summary
The Zoom Speech Summarizer allows engineers to instantly generate recaps of call recordings, preventing customers from repeating themselves during escalations. By sending a call recording to the API, the service streams back a summary as it's generated via Server-Sent Events (SSE). This recap can detail symptoms, steps tried, and open questions, complete with citations linking back to the speaker and timestamp. The outcome is a rapid, context-rich briefing for the next agent, significantly improving support efficiency.

## Key points
- The Speech Summarizer processes audio/video files (WAV, MP3, M4A, WebM, MP4) up to 50 MB and 2 hours.
- Summary updates are streamed in real-time using Server-Sent Events (SSE).
- Summaries can be shaped using built-in templates (e.g., `customer_success`), custom templates, or automatic detection.
- Citations link each summary point to a specific speaker and time range.
- Key configuration options include enabling/disabling diarization (labeling speakers) and controlling the output language.
- The process involves uploading the file to a backend, which forwards it to Zoom, receiving the SSE stream back.
- The summary is updated by replacing the existing text upon receiving new SSE events, rather than appending.

## Why it matters
Software engineers and data practitioners building customer support tools should care because this functionality directly solves the friction point of context switching during support escalations. It allows for the creation of instant, verifiable summaries that drastically reduce agent ramp-up time.

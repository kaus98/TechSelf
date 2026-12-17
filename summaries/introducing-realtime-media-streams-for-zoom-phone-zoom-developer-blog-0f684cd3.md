---
title: "Introducing Realtime Media Streams for Zoom Phone - Zoom Developer Blog"
article: "introducing-realtime-media-streams-for-zoom-phone-zoom-developer-blog-0f684cd3.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/zp-rtms-announcement/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:39:26+00:00"
---

# Summary: Introducing Realtime Media Streams for Zoom Phone - Zoom Developer Blog

## Summary
Realtime Media Streams (RTMS) is now available for Zoom Phone, extending the streaming architecture previously used for Zoom Meetings, Webinars, Video SDK, and Contact Center. This allows developers to access structured, live, per-participant audio and transcript data over WebSockets for real-time analysis of phone conversations. Key capabilities include streaming audio to LLMs, third-party recorders, and AI tools for fraud detection. This enables organizations to build intelligent, real-time call analysis solutions across various business functions.

## Key points
- RTMS for Zoom Phone provides structured, live, per-participant audio and transcript data over WebSockets.
- Use cases include real-time analysis via customer-managed LLMs and third-party recorders.
- It supports fraud detection by streaming active call audio to AI-powered tools.
- Developers can build solutions for quality monitoring/coaching by accessing separated audio streams.
- Custom transcription and translation can be achieved by routing raw audio to chosen speech-to-text providers.
- Compliance and regulated industries benefit from real-time streaming into external systems, bypassing post-call transfers.
- Prerequisites include an active Zoom Developer Pack subscription and a Zoom Phone license for the user.
- Implementation requires creating a general OAuth app and adding the phone RTMS events and scopes.

## Why it matters
Software engineers and data practitioners should care because this unified RTMS architecture allows them to build highly flexible, self-tailored, real-time analytical tools directly on Zoom Phone without relying on pre-built meeting bots or locking data within Zoom's ecosystem.

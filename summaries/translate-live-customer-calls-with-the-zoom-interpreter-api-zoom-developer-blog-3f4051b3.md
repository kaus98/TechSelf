---
title: "Translate live customer calls with the Zoom Interpreter API - Zoom Developer Blog"
article: "translate-live-customer-calls-with-the-zoom-interpreter-api-zoom-developer-blog-3f4051b3.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/translate-live-customer-calls-with-interpreter-api/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:30:27+00:00"
---

# Summary: Translate live customer calls with the Zoom Interpreter API - Zoom Developer Blog

## Summary
The Zoom Interpreter API translates live speech across multiple languages, including Arabic, Chinese, English, French, German, Italian, Japanese, Portuguese, and Spanish, by streaming audio over a WebSocket. This API provides translated speech, translated text, and an optional source transcript in the customer's language in real time. By streaming audio and configuring the session, engineers can achieve immediate, two-way translation, allowing agents to hear customer speech translated instantly.

## Key points
- Supports translation for 10 languages: Arabic, Chinese, English, French, German, Italian, Japanese, Portuguese, and Spanish.
- Audio is streamed via WebSocket, providing translated speech, text, and transcript fragments upon arrival.
- Text fragments are final upon arrival, enabling immediate display and saving without waiting for corrections.
- Two-way translation requires two separate connections: one for the customer's audio (e.g., Spanish $\rightarrow$ English) and one for the agent's audio (e.g., English $\rightarrow$ Spanish).
- Audio input must be 16 kHz mono PCM16, Base64-encoded in JSON events, streamed in 100–200 ms chunks.
- Configuration is done by sending a `session.update` event, specifying input language, output language, and optional voice.
- The quickstart demonstrates relaying events from a server to the browser using a WebSocket with a JWT authorization header.
- The session can be cleanly ended by sending `session.close` and waiting for a `session.closed` event.

## Why it matters
Software engineers and data practitioners should care because this API enables the creation of real-time, multilingual customer support experiences with minimal latency. It allows for immediate integration into call center systems to drastically improve agent efficiency and customer satisfaction.

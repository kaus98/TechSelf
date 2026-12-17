---
title: "Turn meeting summaries into audio recaps with the Zoom Text-to-Speech API - Zoom Developer Blog"
article: "turn-meeting-summaries-into-audio-recaps-with-the-zoom-text-to-speech-api-zoom-d-22445748.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/turn-meeting-summaries-into-audio-recaps-with-tts-api/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:31:10+00:00"
---

# Summary: Turn meeting summaries into audio recaps with the Zoom Text-to-Speech API - Zoom Developer Blog

## Summary
This article details how to convert meeting transcripts into audio recaps using the Zoom Text-to-Speech API in conjunction with the Zoom Summarizer API. The process involves sending a transcript to the Summarizer for a concise recap, and then passing that recap to the TTS API to synthesize speech. This allows users to receive audio summaries, such as catching up on meeting details on the way to a customer visit.

## Key points
- The process requires two API calls: one to the Summarizer API and one to the Text-to-Speech API.
- The Summarizer Fast mode endpoint uses the `recap` task to generate a concise summary from a meeting transcript.
- A helper function is provided to clean Markdown output from the Summarizer before sending it to TTS (removing headings, bold markers, and list bullets).
- The TTS Fast mode endpoint synthesizes the speech, returning raw audio (signed 16-bit little-endian mono PCM at 44.1 kHz).
- Customization options include selecting from 10 voices (e.g., `jenna`) and setting speed (0.5 to 2.0) and volume (0 to 10).
- The quickstart demonstrates streaming the audio response directly to the browser using Node.js/Fetch.
- FFmpeg is used to convert the raw PCM audio stream into a playable WAV file.

## Why it matters
Software engineers and data practitioners should care because this provides a straightforward, two-step workflow to automate the creation of audio meeting summaries, enhancing asynchronous communication workflows.

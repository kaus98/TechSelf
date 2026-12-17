---
title: "Create a speaking-practice partner with the Zoom Voice Agent - Zoom Developer Blog"
article: "create-a-speaking-practice-partner-with-the-zoom-voice-agent-zoom-developer-blog-fd21fbae.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/speaking-practice-partner-with-voice-agent/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:51:43+00:00"
---

# Summary: Create a speaking-practice partner with the Zoom Voice Agent - Zoom Developer Blog

## Summary
The Zoom Voice Agent allows developers to build real-time spoken conversation partners for language learners, enabling practice scenarios like ordering at a cafe. The system manages the conversation loop over a WebSocket connection, handling audio streaming, turn detection, and interruptions. Key capabilities include streaming audio (Base64 PCM16), receiving transcript and response events, and supporting barge-in functionality. The outcome is a customizable, interactive speaking practice experience where the application can provide immediate feedback on the learner's speech.

## Key points
- The Voice Agent handles real-time conversation over a WebSocket connection.
- The system supports streaming input audio (Base64 PCM16, G.711) and receiving various server events.
- Key capabilities include automatic turn detection (Server VAD/semantic VAD) and barge-in support.
- Function calling allows connecting the agent to custom application logic (e.g., switching scenarios).
- Communication flows through events like `session.created`, `input_audio_buffer.append`, and `response.output_audio.delta`.
- Configuration involves defining the `listen` block (audio format/language), `think` block (LLM/role), and `speak` block (voice).
- The quickstart app requires Node v24+ and a Zoom developer account to run.

## Why it matters
Software engineers and data practitioners building language learning apps or conversational AI tools should care because this provides a ready-made, robust framework for creating high-fidelity, real-time voice interaction experiences with minimal boilerplate code.

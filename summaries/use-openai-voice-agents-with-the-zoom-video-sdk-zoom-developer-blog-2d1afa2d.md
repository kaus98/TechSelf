---
title: "Use OpenAI Voice Agents with the Zoom Video SDK - Zoom Developer Blog"
article: "use-openai-voice-agents-with-the-zoom-video-sdk-zoom-developer-blog-2d1afa2d.md"
source: "Zoom Developer Blog"
url: "https://developers.zoom.us/blog/add-realtime-voice-agents-to-zoom-video-sdk/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:34:28+00:00"
---

# Summary: Use OpenAI Voice Agents with the Zoom Video SDK - Zoom Developer Blog

## Summary
This guide details the integration of OpenAI Voice Agents with the Zoom Video SDK to create a low-latency, speech-to-speech (S2S) conversational experience. Key steps involve generating a JWT on the server, joining a Zoom session, and synchronizing the OpenAI agent's lifecycle with the Zoom connection state. The outcome is a fully functional application where users can interact naturally with an AI voice agent while participating in a video conference.

## Key points
- Implements a speech-to-speech (S2S) architecture for fluid, responsive conversations without relying on text transcripts.
- Uses the OpenAI Agents SDK and Zoom Video SDK for integration.
- JWT generation is handled server-side using `jsrsasign` with Zoom SDK Key and Secret.
- The application automatically connects/disconnects the OpenAI Realtime agent upon Zoom session joining/leaving.
- Video rendering is managed by the `renderVideo` function, which attaches/detaches streams based on peer state changes.
- Push-to-Talk (PTT) functionality is implemented to mute the Zoom mic when the user is speaking to the agent.
- The architecture relies on an ephemeral key flow: browser fetches a short-lived token from the server.

## Why it matters
Software engineers and data practitioners building voice/video chat applications should care because this integration provides a ready-made blueprint for adding natural, real-time AI interaction to their platforms.
